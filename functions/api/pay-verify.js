function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json" }
  });
}

const COMMISSION_PERCENT = 10;

export async function onRequestPost(context) {
  try {
    const key = context.env.FLW_SECRET_KEY;
    if (!key) return json({ error: "Payments are not switched on yet." }, 503);

    const body = await context.request.json();
    const txRef = String(body.tx_ref || "");
    const txId = String(body.transaction_id || "").replace(/[^0-9]/g, "");
    if (!txRef) return json({ error: "Missing payment reference." }, 400);

    const co = await context.env.DB
      .prepare("SELECT tx_ref, user_id, items, currency, total, status FROM checkouts WHERE tx_ref = ?")
      .bind(txRef)
      .first();
    if (!co) return json({ error: "Payment not found." }, 404);
    if (co.status === "paid") return json({ ok: true, already: true });
    if (!txId) return json({ error: "The payment was not completed." }, 400);

    const res = await fetch("https://api.flutterwave.com/v3/transactions/" + txId + "/verify", {
      headers: { "Authorization": "Bearer " + key }
    });
    const v = await res.json();
    const d = v && v.data;
    const good = d && d.status === "successful" && d.tx_ref === txRef &&
      String(d.currency).toUpperCase() === co.currency && Number(d.amount) >= Number(co.total);
    if (!good) return json({ error: "We could not confirm this payment." }, 402);

    const claim = await context.env.DB
      .prepare("UPDATE checkouts SET status = 'paid' WHERE tx_ref = ? AND status = 'pending'")
      .bind(txRef)
      .run();
    if (!claim.meta || claim.meta.changes !== 1) return json({ ok: true, already: true });

    const lines = JSON.parse(co.items);
    const stmts = lines.map(l => {
      const lineTotal = Math.round(l.price * l.qty * 100) / 100;
      const commission = Math.round(lineTotal * COMMISSION_PERCENT) / 100;
      return context.env.DB
        .prepare(
          "INSERT INTO orders (buyer_id, seller_id, product_id, quantity, unit_price, currency, total, commission) " +
          "VALUES (?, ?, ?, ?, ?, ?, ?, ?)"
        )
        .bind(co.user_id, l.seller_id, l.id, l.qty, l.price, co.currency, lineTotal, commission);
    });
    await context.env.DB.batch(stmts);
    return json({ ok: true, orders: lines.length });
  } catch (e) {
    return json({ error: "Something went wrong." }, 500);
  }
}
