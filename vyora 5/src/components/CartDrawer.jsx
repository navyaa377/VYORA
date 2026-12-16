import { AnimatePresence, motion } from "motion/react";
import { useNavigate } from "react-router-dom";
import { X, Minus, Plus } from "lucide-react";
import { useStore } from "../store.jsx";
import { productById, inr } from "../data/sample.js";

export default function CartDrawer() {
  const { cart, cartOpen, setCartOpen, setQty } = useStore();
  const nav = useNavigate();
  const total = cart.reduce((n, i) => n + productById(i.id).price * i.qty, 0);
  return (
    <AnimatePresence>
      {cartOpen && (
        <>
          <motion.div className="fixed inset-0 z-50 bg-charcoal/40" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setCartOpen(false)} />
          <motion.aside role="dialog" aria-label="Shopping cart" className="fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col bg-ivory p-6 shadow-lift"
            initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ type: "tween", duration: 0.3 }}>
            <div className="flex items-center justify-between"><h2 className="text-2xl">Your cart</h2>
              <button onClick={() => setCartOpen(false)} aria-label="Close cart"><X /></button></div>
            <div className="mt-6 flex-1 space-y-4 overflow-y-auto">
              {cart.length === 0 && <p className="text-charcoal/60">Your cart is empty. Save something you love from the trending list.</p>}
              {cart.map(({ id, qty }) => { const p = productById(id); return (
                <div key={id} className="flex gap-3 rounded-card bg-white p-3">
                  <img src={p.image} alt="" className="h-20 w-16 rounded-xl object-cover" />
                  <div className="flex-1"><p className="font-medium">{p.name}</p><p className="text-sm">{inr(p.price)}</p>
                    <div className="mt-2 flex items-center gap-3">
                      <button aria-label="Decrease quantity" onClick={() => setQty(id, qty - 1)}><Minus size={16} /></button>{qty}
                      <button aria-label="Increase quantity" onClick={() => setQty(id, qty + 1)}><Plus size={16} /></button></div></div>
                </div>); })}
            </div>
            <div className="mt-4 flex justify-between border-t border-sand pt-4 text-lg"><span>Total</span><span>{inr(total)}</span></div>
            <button className="btn-primary mt-4" disabled={!cart.length} onClick={() => { setCartOpen(false); nav("/checkout"); }}>Checkout</button>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
