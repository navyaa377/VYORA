import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { Sparkles, X, Send, RotateCcw } from "lucide-react";
import { productById, inr } from "../data/sample.js";
import { api, LIVE } from "../api.js";
import { useStore } from "../store.jsx";
import { localReply, START } from "../assistantLocal.js";

const GREETING = { from: "bot", greet: true, ids: [] };

export default function Assistant() {
  const { addToCart, user, orders } = useStore();
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [q, setQ] = useState("");
  const [msgs, setMsgs] = useState([GREETING]);
  const [chips, setChips] = useState(START);
  const end = useRef(null);
  useEffect(() => { end.current?.scrollIntoView({ block: "end" }); }, [msgs, open, busy]);

  const greeting = `Good day${user ? `, ${user.name}` : ""}. I am the VYORA shopping assistant. How may I assist you today?`;

  const send = async (raw) => {
    const text = raw.trim();
    if (!text || busy) return;
    const history = msgs.filter((m) => !m.greet).slice(-6).map((m) => ({ role: m.from === "me" ? "user" : "assistant", content: m.text }));
    setQ(""); setChips([]); setBusy(true);
    setMsgs((m) => [...m, { from: "me", text, ids: [] }]);
    try {
      const r = LIVE ? await api("/assistant", { method: "POST", body: { message: text, history } }) : localReply(text, { orders, user });
      setMsgs((m) => [...m, { from: "bot", text: r.reply, ids: r.ids || [] }]);
      setChips(r.suggestions || []);
    } catch (err) {
      setMsgs((m) => [...m, { from: "bot", text: `I apologise, but I am unable to respond at present. ${err.message}`, ids: [] }]);
      setChips(START);
    }
    setBusy(false);
  };
  const reset = () => { setMsgs([GREETING]); setChips(START); setQ(""); };

  return (
    <>
      <button onClick={() => setOpen(true)} aria-label="Open shopping assistant" className="fixed bottom-6 right-6 z-40 flex items-center gap-2 rounded-full bg-terracotta px-5 py-3 text-sm font-medium text-white shadow-lift transition hover:bg-charcoal active:scale-95">
        <Sparkles size={16} /> Ask VYORA
      </button>
      <AnimatePresence>
        {open && (
          <motion.section role="dialog" aria-label="Shopping assistant" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 24 }}
            className="fixed bottom-6 right-4 z-50 flex h-[34rem] max-h-[85vh] w-[calc(100%-2rem)] max-w-sm flex-col rounded-card bg-ivory shadow-lift">
            <header className="flex items-center justify-between border-b border-sand p-4">
              <h2 className="text-lg">Shopping assistant</h2>
              <span className="flex items-center gap-3">
                <button onClick={reset} aria-label="Start a new conversation" title="New conversation"><RotateCcw size={16} /></button>
                <button onClick={() => setOpen(false)} aria-label="Close assistant"><X size={18} /></button>
              </span>
            </header>
            <div className="flex-1 space-y-3 overflow-y-auto p-4" aria-live="polite">
              {msgs.map((m, i) => (
                <div key={i} className={m.from === "me" ? "text-right" : ""}>
                  <p className={`inline-block max-w-[85%] rounded-2xl px-3 py-2 text-left text-sm ${m.from === "me" ? "bg-charcoal text-ivory" : "bg-white shadow-soft"}`}>{m.greet ? greeting : m.text}</p>
                  <div className="mt-2 space-y-2">{m.ids.map(productById).filter(Boolean).map((p) => (
                    <div key={p.id} className="flex items-center gap-3 rounded-xl bg-white p-2 text-left shadow-soft">
                      <img src={p.image} alt="" className="h-14 w-12 rounded-lg object-cover" />
                      <Link to={`/product/${p.id}`} onClick={() => setOpen(false)} className="flex-1 text-sm hover:text-terracotta">{p.name}<span className="block text-xs text-charcoal/60">{inr(p.price)}</span></Link>
                      <button onClick={() => addToCart(p.id)} className="text-xs text-terracotta">Add to cart</button>
                    </div>))}</div>
                </div>))}
              {busy && <p className="text-sm text-charcoal/60">One moment, please…</p>}
              {!busy && chips.length > 0 && <div className="flex flex-wrap gap-2 pt-1">{chips.map((c) => <button key={c} onClick={() => send(c)} className="rounded-full border border-charcoal/25 px-3 py-1 text-xs transition hover:border-terracotta hover:text-terracotta">{c}</button>)}</div>}
              <div ref={end} />
            </div>
            <form onSubmit={(e) => { e.preventDefault(); send(q); }} className="flex gap-2 border-t border-sand p-3">
              <input value={q} onChange={(e) => setQ(e.target.value)} maxLength={300} placeholder="Please type your question" aria-label="Message" className="flex-1 rounded-full bg-white px-4 py-2 text-sm shadow-soft" />
              <button aria-label="Send" disabled={busy} className="grid h-10 w-10 place-items-center rounded-full bg-charcoal text-ivory disabled:opacity-50"><Send size={16} /></button>
            </form>
          </motion.section>
        )}
      </AnimatePresence>
    </>
  );
}
