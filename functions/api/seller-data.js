function toHex(buf) {
  return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, "0")).join("");
}
function fromHex(hex) {
  const bytes = new Uint8Array(hex.length / 2);
  for (let i = 0; i < bytes.length; i++) bytes[i] = parseInt(hex.substr(i * 2, 2), 16);
  return bytes;
}
async function checkPassword(password, stored) {
  const parts = stored.split(":");
  const salt = fromHex(parts[0]);
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", salt, iterations: 100000, hash: "SHA-256" }, key, 256);
  return toHex(bits) === parts[1];
}
function json(data, status = 200) {
  return new Response(JSON.stringify(data), { status, headers: { "Content-Type": "application/json" } });
}

// Shows a product photo: /api/seller-data?image=PRODUCT_ID
export async function onRequestGet(context) {
  const id = Number(new URL(context.request.url).searchParams.get("image"));
  if (!id) return new Response("", { status: 404 });
  const row = await context.env.DB.prepare("SELECT image FROM products WHERE id = ?").bind(id).first();
  const m = row && row.image ? /^data:([^;]+);base64,(.+)$/.exec(row.image) : null;
  if (!m) return new Response("", { status: 404 });
  const bin = atob(m[2]);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return new Response(bytes, { headers: { "Content-Type": m[1], "Cache-Control": "public, max-age=300" } });
}

export async function onRequestPost(context) {
  try {
    const body = await context.request.json();
    const email = String(body.email || "").trim().toLowerCase();
    const password = String(body.password || "");
    const db = context.env.DB;

    const user = await db.prepare("SELECT id, password_hash, status FROM users WHERE email = ?").bind(email).first();
    if (!user || !(await checkPassword(password, user.password_hash))) {
      return json({ error: "Wrong email or password." }, 401);
    }
    if (user.status === "banned") return json({ error: "This account has been suspended." }, 403);

    const shop = await db.prepare("SELECT * FROM sellers WHERE user_id = ?").bind(user.id).first();
    if (!shop) return json({ ok: true, email: email, noshop: true });

    const products = await db
      .prepare("SELECT id, name, description, price, currency, status FROM products WHERE seller_id = ? ORDER BY id DESC LIMIT 200")
      .bind(shop.id).all();
    const orders = await db
      .prepare("SELECT orders.*, products.name AS product_name FROM orders LEFT JOIN products ON products.id = orders.product_id WHERE orders.seller_id = ? ORDER BY orders.id DESC LIMIT 300")
      .bind(shop.id).all();

    return json({
      ok: true,
      email: email,
      shop: { id: shop.id, shop_name: shop.shop_name, country: shop.country, status: shop.status },
      products: products.results || [],
      orders: orders.results || []
    });
  } catch (e) {
    return json({ error: "Something went wrong." }, 500);
  }
}
