import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { Sparkles, X, Send } from "lucide-react";
import { products, categories, productById, inr } from "../data/sample.js";
import { api, LIVE } from "../api.js";
import { useStore } from "../store.jsx";

// Demo-mode search: keywords, category names and "under ₹1500" budgets.
function localSearch(q) {
  const t = q.toLowerCase();
  const m = t.match(/(?:under|below|less than|within)\s*₹?\s*(\d+)/);
  const max = m ? +m[1] : Infinity;
  const cats = categories.filter((c) => t.includes(c.name.toLowerCase().split(" ")[0])).map((c) => c.name);
  const words = t.split(/\W+/).filter((w) => w.length > 3);
  const ids = products
    .map((p) => ({ p, s: words.filter((w) => (p.name + " " + (p.desc || "")).toLowerCase().includes(w)).length + (cats.includes(p.category) ? 2 : 0) }))
    .filter((x) => x.p.price <= max && x.s > 0)
    .sort((a, b) => b.s - a.s || b.p.rating - a.p.rating).slice(0, 4).map((x) => x.p.id);
  return { reply: ids.length ? "Here's what I found:" : "I couldn't find a match. Try a category or a budget, like “gifts under 1500”.", ids };
}

export default function Assistant() {
  const { addToCart } = useStore();
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [q, setQ] = useState("");
  const [msgs, setMsgs] = useState([{ from: "bot", text: "Hi! Tell me what you're looking for, like “a gift for my mother under 2000”.", ids: [] }]);
  const end = useRef(null);
  useEffect(() => { end.current?.scrollIntoView({ block: "end" }); }, [msgs, open]);

  const send = async (e) => {
    e.preventDefault();
    const text = q.trim();
    if (!text || busy) return;
    setQ(""); setBusy(true);
    setMsgs((m) => [...m, { from: "me", text, ids: [] }]);
    try {
      const r = LIVE ? await api("/assistant", { method: "POST", body: { message: text } }) : localSearch(text);
      setMsgs((m) => [...m, { from: "bot", text: r.reply, ids: r.ids }]);
    } catch (err) { setMsgs((m) => [...m, { from: "bot", text: err.message, ids: [] }]); }
    setBusy(false);
  };

  return (
    <>
      <button onClick={() => setOpen(true)} aria-label="Open shopping assistant" className="fixed bottom-6 right-6 z-40 flex items-center gap-2 rounded-full bg-terracotta px-5 py-3 text-sm font-medium text-white shadow-lift transition hover:bg-charcoal active:scale-95">
        <Sparkles size={16} /> Ask VYORA
      </button>
      <AnimatePresence>
        {open && (
          <motion.section role="dialog" aria-label="Shopping assistant" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 24 }}
            className="fixed bottom-6 right-4 z-50 flex h-[32rem] max-h-[80vh] w-[calc(100%-2rem)] max-w-sm flex-col rounded-card bg-ivory shadow-lift">
            <header className="flex items-center justify-between border-b border-sand p-4"><h2 className="text-lg">Shopping assistant</h2>
              <button onClick={() => setOpen(false)} aria-label="Close assistant"><X size={18} /></button></header>
            <div className="flex-1 space-y-3 overflow-y-auto p-4" aria-live="polite">
              {msgs.map((m, i) => (
                <div key={i} className={m.from === "me" ? "text-right" : ""}>
                  <p className={`inline-block max-w-[85%] rounded-2xl px-3 py-2 text-left text-sm ${m.from === "me" ? "bg-charcoal text-ivory" : "bg-white shadow-soft"}`}>{m.text}</p>
                  <div className="mt-2 space-y-2">{m.ids.map(productById).filter(Boolean).map((p) => (
                    <div key={p.id} className="flex items-center gap-3 rounded-xl bg-white p-2 text-left shadow-soft">
                      <img src={p.image} alt="" className="h-14 w-12 rounded-lg object-cover" />
                      <Link to={`/product/${p.id}`} onClick={() => setOpen(false)} className="flex-1 text-sm hover:text-terracotta">{p.name}<span className="block text-xs text-charcoal/60">{inr(p.price)}</span></Link>
                      <button onClick={() => addToCart(p.id)} className="text-xs text-terracotta">Add</button>
                    </div>))}</div>
                </div>))}
              {busy && <p className="text-sm text-charcoal/60">Looking…</p>}
              <div ref={end} />
            </div>
            <form onSubmit={send} className="flex gap-2 border-t border-sand p-3">
              <input value={q} onChange={(e) => setQ(e.target.value)} maxLength={300} placeholder="What are you looking for?" aria-label="Message" className="flex-1 rounded-full bg-white px-4 py-2 text-sm shadow-soft" />
              <button aria-label="Send" className="grid h-10 w-10 place-items-center rounded-full bg-charcoal text-ivory"><Send size={16} /></button>
            </form>
          </motion.section>
        )}
      </AnimatePresence>
    </>
  );
}
