import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { DashShell, Card, Bars, Table } from "../components/Dash.jsx";
import { useStore } from "../store.jsx";
import { products, categories, productById, inr, stories } from "../data/sample.js";
import StoryCard from "../components/StoryCard.jsx";
import { LIVE, upload, api, uploadMedia } from "../api.js";

const mine = (id) => products.filter((p) => p.sellerId === (LIVE ? id : "s1"));
const steps = ["Placed", "Packed", "Shipped", "Out for delivery", "Delivered"];
const myOrders = (orders) => LIVE ? orders : orders.filter((o) => o.items.some((i) => productById(i.id)?.sellerId === "s1"));
const field = "w-full rounded-full bg-white px-4 py-2 shadow-soft";

export const SellerLayout = () => <DashShell title="Seller dashboard" links={[["Overview", "/seller", true], ["Products", "/seller/products"], ["Orders", "/seller/orders"], ["Store", "/seller/store"], ["Stories", "/seller/stories"], ["Growth", "/seller/growth"]]} />;

export function SOverview() {
  const { orders, myStoreId } = useStore();
  const mo = myOrders(orders);
  const sales = mo.reduce((n, o) => n + o.total, 0);
  return (<div className="space-y-6"><h1 className="text-3xl">Overview</h1>
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <Card label="Total sales" value={inr(sales)} /><Card label="Total orders" value={mo.length} /><Card label="Products" value={mine(myStoreId).length} /><Card label="Store visitors (sample)" value="1,284" /></div>
    <Bars label="Revenue this week (sample data)" data={[["Mon", 4200], ["Tue", 3100], ["Wed", 5800], ["Thu", 4900], ["Fri", 7200], ["Sat", 8800], ["Sun", 6100]]} />
    <h2 className="text-xl">Recent orders</h2>
    {mo.length ? <Table head={["Order", "Date", "Total", "Status"]} rows={mo.slice(0, 5).map((o) => [o.ref || o.id, o.date, inr(o.total), steps[o.status]])} />
      : <p className="text-charcoal/60">No orders yet. Place one from the buyer side to see it here.</p>}</div>);
}

export function SProducts() {
  const { addProduct, updateProduct, removeProduct, notify, myStoreId } = useStore();
  const [files, setFiles] = useState([]);
  const empty = { name: "", price: "", discount: 0, stock: 10, category: "Fashion", desc: "", image: "" };
  const [f, setF] = useState(empty);
  const [editing, setEditing] = useState(null);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const submit = async (e) => {
    e.preventDefault();
    const price = +f.price, mrp = Math.round(price / (1 - f.discount / 100));
    let urls; try { urls = LIVE && files.length ? await upload(files) : undefined; } catch (err) { return notify(err.message); }
    const data = { discount: +f.discount, images: urls || [f.image || "https://picsum.photos/seed/" + f.name + "/600/700"], name: f.name, price, mrp, stock: +f.stock, category: f.category, desc: f.desc, image: f.image || "https://picsum.photos/seed/" + f.name + "/600/700" };
    editing ? updateProduct(editing, data) : addProduct(data);
    setF(empty); setEditing(null); setFiles([]);
  };
  const pick = (e) => { setFiles([...e.target.files]); const file = e.target.files[0]; if (file) setF({ ...f, image: URL.createObjectURL(file) }); }; // Cloudinary upload in Stage 4
  return (<div className="space-y-6"><h1 className="text-3xl">Products</h1>
    <form onSubmit={submit} className="grid gap-3 rounded-card bg-sand/40 p-5 sm:grid-cols-2 lg:grid-cols-3">
      <input required value={f.name} onChange={set("name")} placeholder="Product name" aria-label="Product name" className={field} />
      <input required type="number" min={1} value={f.price} onChange={set("price")} placeholder="Price (₹)" aria-label="Price" className={field} />
      <input type="number" min={0} max={90} value={f.discount} onChange={set("discount")} aria-label="Discount percent" placeholder="Discount %" className={field} />
      <input type="number" min={0} value={f.stock} onChange={set("stock")} aria-label="Inventory" placeholder="Stock" className={field} />
      <select value={f.category} onChange={set("category")} aria-label="Category" className={field}>{categories.map((c) => <option key={c.name}>{c.name}</option>)}</select>
      <input type="file" accept="image/*" multiple onChange={pick} aria-label="Product images" className="text-sm" />
      <textarea value={f.desc} onChange={set("desc")} placeholder="Description" aria-label="Description" className="rounded-card bg-white p-3 shadow-soft sm:col-span-2 lg:col-span-3" />
      <button className="btn-primary sm:col-span-2 lg:col-span-1">{editing ? "Save changes" : "Add product"}</button></form>
    <Table head={["Product", "Price", "Stock", "Actions"]} rows={mine(myStoreId).map((p) => [p.name, inr(p.price), p.stock ?? "—",
      <span className="flex gap-3" key={p.id}>
        <button className="text-terracotta" onClick={() => { setEditing(p.id); setF({ name: p.name, price: p.price, discount: Math.round((1 - p.price / p.mrp) * 100), stock: p.stock ?? 10, category: p.category, desc: p.desc, image: p.image }); }}>Edit</button>
        <button onClick={() => window.confirm("Delete this product?") && removeProduct(p.id)}>Delete</button></span>])} /></div>);
}

export function SOrders() {
  const { orders, updateOrderStatus } = useStore();
  const mo = myOrders(orders);
  return (<div className="space-y-6"><h1 className="text-3xl">Orders</h1>
    {mo.length ? <Table head={["Order", "Deliver to", "Items", "Status"]} rows={mo.map((o) => [o.ref || o.id, o.address.text, o.items.map((i) => `${i.name || productById(i.id)?.name} ×${i.qty}`).join(", "),
      <select key={o.id} aria-label={`Status of ${o.id}`} value={o.status} onChange={(e) => updateOrderStatus(o.id, +e.target.value)} className="rounded-full bg-ivory px-3 py-1">{steps.map((s, n) => <option key={s} value={n}>{s}</option>)}</select>])} />
      : <p className="text-charcoal/60">Incoming orders will appear here.</p>}</div>);
}

export function SStore() {
  const { storeInfo, setStoreInfo } = useStore();
  const [brand, setBrand] = useState(storeInfo.brand);
  const [story, setStory] = useState(storeInfo.story);
  const file = (k) => (e) => e.target.files[0] && setStoreInfo({ [k]: URL.createObjectURL(e.target.files[0]) });
  return (<div className="max-w-xl space-y-4"><h1 className="text-3xl">Store customization</h1>
    <label className="block text-sm">Brand name<input value={brand} onChange={(e) => setBrand(e.target.value)} className={field + " mt-1"} /></label>
    <label className="block text-sm">Brand story<textarea value={story} onChange={(e) => setStory(e.target.value)} className="mt-1 w-full rounded-card bg-white p-3 shadow-soft" /></label>
    <label className="block text-sm">Logo<input type="file" accept="image/*" onChange={file("logo")} className="mt-1 block" /></label>
    <label className="block text-sm">Banner<input type="file" accept="image/*" onChange={file("banner")} className="mt-1 block" /></label>
    <div className="flex gap-3"><button className="btn-primary" onClick={() => setStoreInfo({ brand, story })}>Save store</button><Link to="/store/s1" className="btn-ghost">View public storefront</Link></div></div>);
}

export function SGrowth() {
  const { myStoreId } = useStore();
  return (<div className="space-y-6"><h1 className="text-3xl">Business growth</h1>
    <div className="grid gap-4 lg:grid-cols-2">
      <Bars label="Monthly sales (sample data)" data={[["Aug", 32], ["Sep", 41], ["Oct", 38], ["Nov", 56], ["Dec", 72]]} />
      <Bars label="Customer cities (sample data)" data={[["Pune", 40], ["Mumbai", 34], ["Delhi", 22], ["Bengaluru", 28]]} /></div>
    <h2 className="text-xl">Product performance</h2>
    <Table head={["Product", "Rating", "Reviews"]} rows={mine(myStoreId).map((p) => [p.name, p.rating, p.reviews])} />
    <h2 className="text-xl">Opportunities</h2>
    <ul className="list-inside list-disc text-sm text-charcoal/80"><li>Apply for the New Brand Spotlight on the homepage.</li><li>Run a festive-season discount on your top-rated product.</li></ul></div>);
}

export function SStories() {
  const { notify } = useStore();
  const [, tick] = useState(0);
  const [own, setOwn] = useState([]);
  const [f, setF] = useState({ title: "", text: "" });
  const [file, setFile] = useState(null);
  const [key, setKey] = useState(0);
  const load = () => LIVE ? api("/seller/stories").then(setOwn).catch((e) => notify(e.message)) : tick((n) => n + 1);
  useEffect(() => { if (LIVE) load(); }, []);
  const list = LIVE ? own.map((s) => ({ id: s._id, sellerId: s.store, title: s.title, text: s.text, media: s.media, type: s.type })) : stories.filter((s) => s.sellerId === "s1");
  const submit = async (e) => {
    e.preventDefault();
    if (!file) return notify("Add a photo or video");
    try {
      if (LIVE) { const m = await uploadMedia(file); await api("/seller/stories", { method: "POST", body: { ...f, media: m.url, type: m.type } }); }
      else stories.unshift({ id: "st" + (Date.now() % 1e6), sellerId: "s1", ...f, media: URL.createObjectURL(file), type: file.type.startsWith("video") ? "video" : "image" });
      setF({ title: "", text: "" }); setFile(null); setKey((k) => k + 1); notify("Story published"); load();
    } catch (err) { notify(err.message); }
  };
  const remove = async (id) => {
    try { LIVE ? await api(`/seller/stories/${id}`, { method: "DELETE" }) : stories.splice(stories.findIndex((s) => s.id === id), 1); notify("Story deleted"); load(); }
    catch (err) { notify(err.message); }
  };
  return (<div className="space-y-6"><h1 className="text-3xl">Creator stories</h1>
    <p className="text-sm text-charcoal/60">Show how your products are made. Stories appear publicly once your store is verified.</p>
    <form onSubmit={submit} className="grid max-w-xl gap-3 rounded-card bg-sand/40 p-5">
      <input required value={f.title} maxLength={100} onChange={(e) => setF({ ...f, title: e.target.value })} placeholder="Story title" aria-label="Story title" className={field} />
      <textarea value={f.text} maxLength={600} onChange={(e) => setF({ ...f, text: e.target.value })} placeholder="Tell the story" aria-label="Story text" className="rounded-card bg-white p-3 shadow-soft" />
      <input key={key} type="file" accept="image/*,video/*" onChange={(e) => setFile(e.target.files[0] || null)} aria-label="Photo or video" className="text-sm" />
      <button className="btn-primary">Publish story</button></form>
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">{list.map((s) => <div key={s.id}><StoryCard s={s} /><button onClick={() => window.confirm("Delete this story?") && remove(s.id)} className="mt-2 text-sm text-terracotta">Delete</button></div>)}</div></div>);
}
