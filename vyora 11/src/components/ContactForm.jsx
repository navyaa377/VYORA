import { useState } from "react";
import { api, LIVE } from "../api.js";
import { useStore } from "../store.jsx";
import { site } from "../config.js";

const field = "w-full rounded-full bg-white px-4 py-2 shadow-soft";
export default function ContactForm({ topics, defaultTopic }) {
  const { notify } = useStore();
  const [f, setF] = useState({ name: "", email: "", topic: defaultTopic || topics[0], message: "" });
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const submit = async (e) => {
    e.preventDefault();
    if (!LIVE) { notify("Demo mode: nothing was sent"); return setSent(true); }
    setBusy(true);
    try { await api("/contact", { method: "POST", body: f }); setSent(true); } catch (err) { notify(err.message); }
    setBusy(false);
  };
  if (sent) return <div className="rounded-card bg-sand/40 p-6"><h3 className="text-xl">Thank you</h3><p className="mt-2 text-sm">We'll reply to {f.email} within {site.replyTime}.</p></div>;
  return (
    <form onSubmit={submit} className="grid gap-3 rounded-card bg-sand/40 p-5">
      <input required maxLength={80} value={f.name} onChange={set("name")} placeholder="Your name" aria-label="Your name" className={field} />
      <input required type="email" maxLength={120} value={f.email} onChange={set("email")} placeholder="Email" aria-label="Email" className={field} />
      <select value={f.topic} onChange={set("topic")} aria-label="Topic" className={field}>{topics.map((t) => <option key={t}>{t}</option>)}</select>
      <textarea required minLength={10} maxLength={2000} value={f.message} onChange={set("message")} placeholder="How can we help? Include your order number if you have one." aria-label="Message" rows={5} className="rounded-card bg-white p-3 shadow-soft" />
      <button className="btn-primary" disabled={busy}>{busy ? "Sending…" : "Send message"}</button>
    </form>
  );
}
