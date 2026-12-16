import { products, sellers, stories } from "./data/sample.js";

// Live mode is on only when VITE_API_URL is set (see .env.example). Otherwise the demo data is used.
const BASE = import.meta.env.VITE_API_URL;
export const LIVE = Boolean(BASE);
const token = () => sessionStorage.getItem("vyora_token");
export const setToken = (t) => (t ? sessionStorage.setItem("vyora_token", t) : sessionStorage.removeItem("vyora_token"));

export const api = async (path, { method = "GET", body } = {}) => {
  const res = await fetch(BASE + path, { method, headers: { "Content-Type": "application/json", ...(token() && { Authorization: `Bearer ${token()}` }) }, body: body && JSON.stringify(body) });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || "Request failed");
  return data;
};

export const upload = async (files) => {
  const fd = new FormData();
  [...files].forEach((f) => fd.append("images", f));
  const res = await fetch(BASE + "/seller/upload", { method: "POST", headers: { Authorization: `Bearer ${token()}` }, body: fd });
  const d = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(d.error || "Image upload failed");
  return d.urls;
};

export const uploadMedia = async (file) => {
  const fd = new FormData(); fd.append("media", file);
  const res = await fetch(BASE + "/seller/upload-media", { method: "POST", headers: { Authorization: `Bearer ${token()}` }, body: fd });
  const d = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(d.error || "Upload failed");
  return d;
};

export const loadRazorpay = () => new Promise((ok, no) => {
  if (window.Razorpay) return ok();
  const s = document.createElement("script");
  s.src = "https://checkout.razorpay.com/v1/checkout.js";
  s.onload = ok; s.onerror = () => no(new Error("Could not load Razorpay"));
  document.body.appendChild(s);
});

// API order -> the shape the UI already uses. storeId limits a seller's view to their own items.
export const normOrder = (o, storeId) => {
  const items = o.items.filter((i) => !storeId || i.store === storeId).map((i) => ({ id: i.product, name: i.name, qty: i.qty, price: i.price }));
  return { id: o._id, ref: "VY" + o._id.slice(-6).toUpperCase(), items, total: items.reduce((n, i) => n + i.price * i.qty, 0), address: { text: o.address }, date: new Date(o.createdAt).toLocaleDateString("en-IN"), status: o.status };
};

// Replace the demo arrays (in place) with API data so every existing component keeps working.
export async function loadCatalog() {
  const [prods, stores, sto] = await Promise.all([api("/products"), api("/stores"), api("/stories")]);
  const seed = (s) => `https://picsum.photos/seed/${s}`;
  const mk = (id, brand, x = {}) => ({ id, brand, owner: "Independent creator", city: "India", story: "", products: 0, avatar: `${seed(id)}/200/200`, cover: `${seed(id + "c")}/600/400`, ...x });
  const map = new Map();
  stores.forEach((s) => map.set(s._id, mk(s._id, s.brand, { owner: s.owner?.name || "Independent creator", city: (s.address || "").split(",").pop().trim() || "India", story: s.story || "", ...(s.logo && { avatar: s.logo }), ...(s.banner && { cover: s.banner }), isNew: Date.now() - Date.parse(s.createdAt) < 30 * 864e5 })));
  prods.forEach((p) => { const sid = p.store?._id || p.store; if (!map.has(sid)) map.set(sid, mk(sid, p.store?.brand || "Independent brand")); });
  const list = prods.map((p) => ({ id: p._id, name: p.name, price: p.price, mrp: p.mrp, rating: p.rating, reviews: p.reviewCount, sellerId: p.store?._id || p.store, image: p.images?.[0] || `${seed(p._id)}/600/700`, category: p.category, desc: p.desc || "", stock: p.stock, added: Date.parse(p.createdAt) }));
  list.forEach((p) => { map.get(p.sellerId).products++; });
  stories.splice(0, stories.length, ...sto.map((s) => ({ id: s._id, sellerId: s.store, title: s.title, text: s.text, media: s.media, type: s.type })));
  products.splice(0, products.length, ...list);
  sellers.splice(0, sellers.length, ...map.values());
}
