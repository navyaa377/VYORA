import { useState, useEffect, useCallback } from "react";
import { DashShell, Card, Bars, Table } from "../components/Dash.jsx";
import { useStore } from "../store.jsx";
import { api, LIVE } from "../api.js";
import { products, sellers, sellerById, inr } from "../data/sample.js";

export const AdminLayout = () => <DashShell title="Admin panel" links={[["Users", "/admin", true], ["Sellers", "/admin/sellers"], ["Products", "/admin/products"], ["Orders", "/admin/orders"], ["Payments", "/admin/payments"], ["Disputes", "/admin/disputes"], ["Messages", "/admin/messages"], ["Analytics", "/admin/analytics"]]} />;
const H = ({ children }) => <h1 className="mb-6 text-3xl">{children}</h1>;
const ref = (id) => "VY" + String(id).slice(-6).toUpperCase();
const day = (d) => new Date(d).toLocaleDateString("en-IN");
const stat = ["Placed", "Packed", "Shipped", "Out for delivery", "Delivered"];

// Live mode: fetch from the admin API. Returns [data, reload]; data is null while loading.
function useLive(path) {
  const { notify } = useStore();
  const [d, setD] = useState(null);
  const load = useCallback(() => api(path).then(setD).catch((e) => { notify(e.message); setD([]); }), [path]);
  useEffect(() => { if (LIVE) load(); }, [load]);
  return [d, load];
}
const Wait = () => <p className="text-charcoal/60">Loading…</p>;

export function AUsers() {
  const [d] = useLive("/admin/users");
  if (LIVE) return (<div><H>Users</H>{d ? <Table head={["Name", "Email", "Role", "Joined"]} rows={d.map((u) => [u.name, u.email, u.role, day(u.createdAt)])} /> : <Wait />}</div>);
  return (<div><H>Users</H><Table head={["Name", "Role", "City"]} rows={[["Riya Kulkarni", "Buyer", "Pune"], ["Dev Malhotra", "Buyer", "Delhi"], ...sellers.map((s) => [s.owner, "Seller", s.city])]} /></div>);
}

export function ASellers() {
  const [d, load] = useLive("/admin/stores");
  const { notify } = useStore();
  const [ok, setOk] = useState(["s1", "s2", "s3"]);
  const verify = (id) => api(`/admin/stores/${id}/verify`, { method: "PATCH" }).then(() => { notify("Seller verified"); load(); }).catch((e) => notify(e.message));
  if (LIVE) return (<div><H>Seller verification</H>{d ? <Table head={["Brand", "Owner", "Status", ""]} rows={d.map((s) => [s.brand, s.owner?.name, s.verified ? "Verified" : "Pending", s.verified ? "" : <button key={s._id} className="text-terracotta" onClick={() => verify(s._id)}>Verify</button>])} /> : <Wait />}</div>);
  return (<div><H>Seller verification</H><Table head={["Brand", "Owner", "Status", ""]} rows={sellers.map((s) => [s.brand, s.owner, ok.includes(s.id) ? "Verified" : "Pending", ok.includes(s.id) ? "" : <button key={s.id} className="text-terracotta" onClick={() => setOk([...ok, s.id])}>Verify</button>])} /></div>);
}

export function AProducts() {
  const { removeProduct } = useStore();
  return (<div><H>Product moderation</H><Table head={["Product", "Seller", "Price", ""]} rows={products.map((p) => [p.name, sellerById(p.sellerId)?.brand, inr(p.price), <button key={p.id} onClick={() => window.confirm("Hide this listing from the marketplace?") && removeProduct(p.id)}>{LIVE ? "Hide" : "Remove"}</button>])} /></div>);
}

export function AOrders() {
  const { orders } = useStore();
  const [d] = useLive("/admin/orders");
  if (LIVE) return (<div><H>Order monitoring</H>{d ? <Table head={["Order", "Date", "Total", "Status", "Payment"]} rows={d.map((o) => [ref(o._id), day(o.createdAt), inr(o.total), stat[o.status], o.payment?.status])} /> : <Wait />}</div>);
  return (<div><H>Order monitoring</H>{orders.length ? <Table head={["Order", "Date", "Total", "Status"]} rows={orders.map((o) => [o.id, o.date, inr(o.total), stat[o.status]])} /> : <p className="text-charcoal/60">No orders yet.</p>}</div>);
}

export function APayments() {
  const [d] = useLive("/admin/payments");
  if (LIVE) return (<div><H>Payment monitoring</H>{d ? <Table head={["Order", "Razorpay payment", "Amount", "Status"]} rows={d.map((o) => [ref(o._id), o.payment?.razorpayPaymentId || "—", inr(o.total), o.payment?.status])} /> : <Wait />}</div>);
  return (<div><H>Payment monitoring</H><p className="mb-4 text-sm text-charcoal/60">Sample data. Set VITE_API_URL for live payments.</p><Table head={["Reference", "Amount", "Status"]} rows={[["PAY-2041", inr(3499), "Captured"], ["PAY-2042", inr(1299), "Captured"]]} /></div>);
}

export function ADisputes() {
  const [d, load] = useLive("/admin/disputes");
  const { notify } = useStore();
  const [open, setOpen] = useState(["D-101", "D-102"]);
  const resolve = (id) => api(`/admin/disputes/${id}/resolve`, { method: "PATCH" }).then(() => { notify("Dispute resolved"); load(); }).catch((e) => notify(e.message));
  if (LIVE) return (<div><H>Disputes</H>{d ? (d.length ? <Table head={["Order", "Issue", "Status", ""]} rows={d.map((x) => [ref(x.order), x.issue, x.status, x.status === "open" ? <button key={x._id} className="text-terracotta" onClick={() => resolve(x._id)}>Mark resolved</button> : ""])} /> : <p className="text-charcoal/60">No disputes reported.</p>) : <Wait />}</div>);
  return (<div><H>Disputes</H><Table head={["Case", "Issue", "Status", ""]} rows={[["D-101", "Item arrived damaged"], ["D-102", "Wrong size delivered"]].map(([id, t]) => [id, t, open.includes(id) ? "Open" : "Resolved", open.includes(id) ? <button key={id} className="text-terracotta" onClick={() => setOpen(open.filter((x) => x !== id))}>Mark resolved</button> : ""])} /></div>);
}

export function AMessages() {
  const [d, load] = useLive("/admin/messages");
  const { notify } = useStore();
  const done = (id) => api(`/admin/messages/${id}/done`, { method: "PATCH" }).then(() => { notify("Marked done"); load(); }).catch((e) => notify(e.message));
  if (!LIVE) return (<div><H>Messages</H><p className="text-charcoal/60">Contact and support messages appear here in live mode.</p></div>);
  return (<div><H>Messages</H>{d ? (d.length ? <Table head={["From", "Topic", "Message", "Status", ""]} rows={d.map((m) => [`${m.name} (${m.email})`, m.topic, m.message, m.status, m.status === "new" ? <button key={m._id} className="text-terracotta" onClick={() => done(m._id)}>Mark done</button> : ""])} /> : <p className="text-charcoal/60">No messages yet.</p>) : <Wait />}</div>);
}

export function AAnalytics() {
  const [d] = useLive("/admin/analytics");
  const a = LIVE ? d : { stores: sellers.length, products: products.length, orders: 520, gmv: 482000, users: 0 };
  return (<div className="space-y-6"><H>Platform analytics</H>{a ? (<>
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"><Card label="Users" value={a.users ?? "—"} /><Card label="Sellers" value={a.stores} /><Card label="Listings" value={a.products} /><Card label="GMV (paid orders)" value={inr(a.gmv)} /></div>
    {!LIVE && <Bars label="Monthly orders (sample data)" data={[["Aug", 120], ["Sep", 180], ["Oct", 240], ["Nov", 390], ["Dec", 520]]} />}</>) : <Wait />}</div>);
}
