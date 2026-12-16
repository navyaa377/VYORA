import { useState } from "react";
import { DashShell, Card, Bars, Table } from "../components/Dash.jsx";
import { useStore } from "../store.jsx";
import { products, sellers, sellerById, inr } from "../data/sample.js";

export const AdminLayout = () => <DashShell title="Admin panel" links={[["Users", "/admin", true], ["Sellers", "/admin/sellers"], ["Products", "/admin/products"], ["Orders", "/admin/orders"], ["Payments", "/admin/payments"], ["Disputes", "/admin/disputes"], ["Analytics", "/admin/analytics"]]} />;
const H = ({ children }) => <h1 className="mb-6 text-3xl">{children}</h1>;

export const AUsers = () => (<div><H>Users</H><Table head={["Name", "Role", "City"]} rows={[["Riya Kulkarni", "Buyer", "Pune"], ["Dev Malhotra", "Buyer", "Delhi"], ...sellers.map((s) => [s.owner, "Seller", s.city])]} /></div>);

export function ASellers() {
  const [ok, setOk] = useState(["s1", "s2", "s3"]);
  return (<div><H>Seller verification</H><Table head={["Brand", "Owner", "Status", ""]} rows={sellers.map((s) => [s.brand, s.owner, ok.includes(s.id) ? "Verified" : "Pending",
    ok.includes(s.id) ? "" : <button key={s.id} className="text-terracotta" onClick={() => setOk([...ok, s.id])}>Verify</button>])} /></div>);
}
export function AProducts() {
  const { removeProduct } = useStore();
  return (<div><H>Product moderation</H><Table head={["Product", "Seller", "Price", ""]} rows={products.map((p) => [p.name, sellerById(p.sellerId)?.brand, inr(p.price),
    <button key={p.id} onClick={() => window.confirm("Remove this listing?") && removeProduct(p.id)}>Remove</button>])} /></div>);
}
const stat = ["Placed", "Packed", "Shipped", "Out for delivery", "Delivered"];
export function AOrders() {
  const { orders } = useStore();
  return (<div><H>Order monitoring</H>{orders.length ? <Table head={["Order", "Date", "Total", "Status"]} rows={orders.map((o) => [o.id, o.date, inr(o.total), stat[o.status]])} /> : <p className="text-charcoal/60">No orders yet.</p>}</div>);
}
export const APayments = () => (<div><H>Payment monitoring</H><p className="mb-4 text-sm text-charcoal/60">Sample data. Live payments appear once Razorpay is integrated.</p>
  <Table head={["Reference", "Amount", "Status"]} rows={[["PAY-2041", inr(3499), "Captured"], ["PAY-2042", inr(1299), "Captured"], ["PAY-2043", inr(749), "Refunded"]]} /></div>);
export function ADisputes() {
  const [open, setOpen] = useState(["D-101", "D-102"]);
  return (<div><H>Disputes</H><Table head={["Case", "Issue", "Status", ""]} rows={[["D-101", "Item arrived damaged", "D-101"], ["D-102", "Wrong size delivered", "D-102"]].map(([id, t]) => [id, t, open.includes(id) ? "Open" : "Resolved",
    open.includes(id) ? <button key={id} className="text-terracotta" onClick={() => setOpen(open.filter((x) => x !== id))}>Mark resolved</button> : ""])} /></div>);
}
export const AAnalytics = () => (<div className="space-y-6"><H>Platform analytics</H>
  <div className="grid gap-4 sm:grid-cols-3"><Card label="Sellers" value={sellers.length} /><Card label="Listings" value={products.length} /><Card label="GMV (sample)" value={inr(482000)} /></div>
  <Bars label="Monthly orders (sample data)" data={[["Aug", 120], ["Sep", 180], ["Oct", 240], ["Nov", 390], ["Dec", 520]]} /></div>);
