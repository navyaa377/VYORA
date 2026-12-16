import { NavLink, Outlet, Link } from "react-router-dom";
import { motion } from "motion/react";
import { useStore } from "../store.jsx";

// Shared shell for seller + admin: sidebar on desktop, bottom bar on mobile.
export function DashShell({ title, links }) {
  const { logout } = useStore();
  const cls = ({ isActive }) => `rounded-full px-4 py-2 text-sm transition ${isActive ? "bg-charcoal text-ivory" : "hover:bg-sand/50"}`;
  return (
    <div className="min-h-screen md:grid md:grid-cols-[230px_1fr]">
      <aside className="fixed bottom-0 z-40 flex w-full gap-1 overflow-x-auto border-t border-sand bg-ivory p-2 md:static md:flex-col md:gap-2 md:border-0 md:bg-white md:p-5 md:shadow-soft">
        <Link to="/" className="hidden font-display text-xl tracking-[0.18em] md:block">VYORA</Link>
        <p className="mb-2 hidden text-xs text-charcoal/60 md:block">{title}</p>
        {links.map(([l, to, end]) => <NavLink key={to} to={to} end={end} className={cls}>{l}</NavLink>)}
        <button onClick={logout} className="whitespace-nowrap rounded-full px-4 py-2 text-left text-sm hover:bg-sand/50 md:mt-auto">Log out</button>
      </aside>
      <main className="p-5 pb-24 md:p-10"><Outlet /></main>
    </div>
  );
}
export const Card = ({ label, value }) => (
  <div className="rounded-card bg-white p-5 shadow-soft"><p className="text-sm text-charcoal/60">{label}</p><p className="mt-1 font-display text-3xl">{value}</p></div>
);
export function Bars({ data, label }) {
  const max = Math.max(...data.map((d) => d[1]));
  return (
    <div className="rounded-card bg-white p-5 shadow-soft"><p className="mb-4 font-medium">{label}</p>
      <div className="flex h-40 items-end gap-3">{data.map(([k, v]) => (
        <div key={k} className="flex flex-1 flex-col items-center gap-1">
          <motion.div className="w-full rounded-t-lg bg-terracotta" initial={{ height: 0 }} animate={{ height: `${(v / max) * 100}%` }} transition={{ duration: 0.7 }} title={String(v)} />
          <span className="text-xs">{k}</span></div>))}</div></div>
  );
}
export const Table = ({ head, rows }) => (
  <div className="overflow-x-auto rounded-card bg-white shadow-soft"><table className="w-full text-left text-sm">
    <thead className="bg-sand/40"><tr>{head.map((h) => <th key={h} className="px-4 py-3 font-medium">{h}</th>)}</tr></thead>
    <tbody>{rows.map((r, i) => <tr key={i} className="border-t border-sand/50">{r.map((c, j) => <td key={j} className="px-4 py-3">{c}</td>)}</tr>)}</tbody></table></div>
);
