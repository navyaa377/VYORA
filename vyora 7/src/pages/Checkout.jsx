import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useStore } from "../store.jsx";
import { LIVE } from "../api.js";
import { productById, inr } from "../data/sample.js";

export default function Checkout() {
  const { cart, addresses, addAddress, placeOrder, setQty, checkout, notify, user } = useStore();
  const [sel, setSel] = useState(addresses[0]?.id);
  const [newAddr, setNewAddr] = useState("");
  const nav = useNavigate();
  const total = cart.reduce((n, i) => n + productById(i.id).price * i.qty, 0);
  if (!cart.length) return <div className="container-x py-32 text-center"><h1 className="text-3xl">Your cart is empty</h1><Link to="/explore" className="btn-primary mt-6">Explore products</Link></div>;
  return (
    <div className="container-x grid gap-10 py-10 md:grid-cols-[1fr_380px]">
      <div>
        <h1 className="text-4xl">Checkout</h1>
        <h2 className="mt-8 text-xl">Delivery address</h2>
        <div className="mt-3 space-y-3" role="radiogroup">{addresses.map((a) => (
          <label key={a.id} className={`block cursor-pointer rounded-card bg-white p-4 shadow-soft ${sel === a.id ? "ring-2 ring-terracotta" : ""}`}>
            <input type="radio" name="addr" className="mr-2 accent-terracotta" checked={sel === a.id} onChange={() => setSel(a.id)} /><b>{a.label}</b><p className="ml-5 text-sm">{a.text}</p></label>))}</div>
        <form className="mt-4 flex gap-2" onSubmit={(e) => { e.preventDefault(); if (newAddr.trim()) { addAddress(newAddr); setNewAddr(""); } }}>
          <input value={newAddr} onChange={(e) => setNewAddr(e.target.value)} aria-label="New address" placeholder="Add a new address" className="flex-1 rounded-full bg-white px-4 py-2 shadow-soft" />
          <button className="btn-ghost">Add</button></form>
      </div>
      <aside className="h-fit rounded-card bg-white p-6 shadow-soft">
        <h2 className="text-xl">Order summary</h2>
        {cart.map(({ id, qty }) => { const p = productById(id); return (
          <div key={id} className="mt-3 flex items-center justify-between gap-2 text-sm"><span className="flex-1">{p.name}</span>
            <input type="number" min={0} value={qty} aria-label={`Quantity of ${p.name}`} onChange={(e) => setQty(id, +e.target.value)} className="w-14 rounded-full bg-ivory px-2 py-1" />
            <span>{inr(p.price * qty)}</span></div>); })}
        <p className="mt-4 flex justify-between border-t border-sand pt-4 text-lg"><span>Total</span><span>{inr(total)}</span></p>
        <button className="btn-primary mt-4 w-full" onClick={async () => { const a = addresses.find((x) => x.id === sel); if (!LIVE) { placeOrder(a); return nav("/orders"); } if (!user) return nav("/login"); try { await checkout(a); nav("/orders"); } catch (e) { notify(e.message); } }}>Place order</button>
        <p className="mt-3 text-xs text-charcoal/60">{LIVE ? "Payments are processed securely by Razorpay." : "Demo checkout: no payment is taken."}</p>
      </aside>
    </div>
  );
}
