function toHex(buf) {
  return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, "0")).join("");
}

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json" }
  });
}

export async function onRequestPost(context) {
  try {
    const key = context.env.FLW_SECRET_KEY;
    if (!key) return json({ error: "Payments are not switched on yet." }, 503);

    const body = await context.request.json();
    const email = String(body.email || "").trim().toLowerCase();
    const token = String(body.token || "");
    const items = Array.isArray(body.items) ? body.items.slice(0, 30) : [];
    if (!email || !token) return json({ error: "Please log in again." }, 401);
    if (!items.length) return json({ error: "Your cart is empty." }, 400);

    const hash = toHex(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(token)));
    const user = await context.env.DB
      .prepare("SELECT id, status FROM users WHERE email = ? AND session_token = ?")
      .bind(email, hash)
      .first();
    if (!user) return json({ error: "Please log in again." }, 401);
    if (user.status === "banned") return json({ error: "This account has been suspended." }, 403);

    const lines = [];
    let currency = null;
    let total = 0;
    for (const it of items) {
      const id = Number(it.id);
      const qty = Math.floor(Number(it.qty));
      if (!id || !(qty >= 1 && qty <= 100)) return json({ error: "Please check your cart." }, 400);
      const p = await context.env.DB
        .prepare(
          "SELECT products.id, products.name, products.price, products.currency, products.seller_id, sellers.user_id AS seller_user " +
          "FROM products JOIN sellers ON sellers.id = products.seller_id " +
          "WHERE products.id = ? AND products.status = 'active' AND sellers.status = 'active'"
        )
        .bind(id)
        .first();
      if (!p) return json({ error: "An item in your cart is no longer available." }, 404);
      if (p.seller_user === user.id) return json({ error: "You cannot buy from your own shop." }, 400);
      if (currency && p.currency !== currency) {
        return json({ error: "Your cart has items in different currencies. Please pay for one currency at a time." }, 400);
      }
      currency = p.currency;
      total += p.price * qty;
      lines.push({ id: p.id, qty: qty, price: p.price, seller_id: p.seller_id });
    }
    total = Math.round(total * 100) / 100;

    const rnd = new Uint8Array(6);
    crypto.getRandomValues(rnd);
    const txRef = "NX-" + Date.now() + "-" + toHex(rnd);

    await context.env.DB
      .prepare("INSERT INTO checkouts (tx_ref, user_id, items, currency, total, status) VALUES (?, ?, ?, ?, ?, 'pending')")
      .bind(txRef, user.id, JSON.stringify(lines), currency, total)
      .run();

    const origin = new URL(context.request.url).origin;
    const res = await fetch("https://api.flutterwave.com/v3/payments", {
      method: "POST",
      headers: { "Authorization": "Bearer " + key, "Content-Type": "application/json" },
      body: JSON.stringify({
        tx_ref: txRef,
        amount: total,
        currency: currency,
        redirect_url: origin + "/pay-done.html",
        customer: { email: email },
        customizations: { title: "Nexora Market AI", description: "Your Nexora order" }
      })
    });
    const data = await res.json();
    if (!data || !data.data || !data.data.link) {
      return json({ error: (data && data.message) || "Could not start the payment." }, 502);
    }
    return json({ ok: true, link: data.data.link, total: total, currency: currency });
  } catch (e) {
    return json({ error: "Something went wrong." }, 500);
  }
}
