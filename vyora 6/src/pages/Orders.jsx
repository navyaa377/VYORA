import { Link } from "react-router-dom";
import { Check } from "lucide-react";
import { useStore } from "../store.jsx";
import { api, LIVE } from "../api.js";
import { productById, inr } from "../data/sample.js";

const steps = ["Placed", "Packed", "Shipped", "Out for delivery", "Delivered"];

export default function Orders() {
  const { orders, notify } = useStore();
  return (
    <div className="container-x py-10"><h1 className="text-4xl">My orders</h1>
      {!orders.length && <div className="mt-8"><p className="text-charcoal/60">No orders yet.</p><Link to="/explore" className="btn-primary mt-4">Start shopping</Link></div>}
      <div className="mt-8 space-y-6">{orders.map((o) => (
        <section key={o.id} className="rounded-card bg-white p-6 shadow-soft" aria-label={`Order ${o.id}`}>
          <div className="flex flex-wrap justify-between gap-2"><h2 className="text-xl">Order {o.ref || o.id}</h2><p className="text-sm text-charcoal/60">{o.date} · {inr(o.total)}</p></div>
          <ul className="mt-3 text-sm">{o.items.map((i) => <li key={i.id}><Link className="hover:text-terracotta" to={`/product/${i.id}`}>{i.name || productById(i.id)?.name}</Link> × {i.qty}</li>)}</ul>
          <p className="mt-2 text-sm text-charcoal/60">Delivering to {o.address.text}</p>
          <ol className="mt-5 flex justify-between gap-1" aria-label="Order tracking">{steps.map((s, n) => (
            <li key={s} className="flex flex-1 flex-col items-center gap-1 text-center text-xs">
              <span className={`grid h-7 w-7 place-items-center rounded-full ${n <= o.status ? "bg-terracotta text-white" : "bg-sand/60"}`}>{n <= o.status && <Check size={14} />}</span>{s}</li>))}</ol>
          {LIVE && <button className="mt-4 text-sm text-terracotta" onClick={async () => { const issue = window.prompt("What went wrong with this order?"); if (issue) { try { await api(`/orders/${o.id}/dispute`, { method: "POST", body: { issue } }); notify("Report sent"); } catch (e) { notify(e.message); } } }}>Report a problem</button>}
        </section>))}</div>
    </div>
  );
}
