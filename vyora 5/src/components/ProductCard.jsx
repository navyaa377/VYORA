import { Star, ShoppingBag } from "lucide-react";
import { motion } from "motion/react";
import { inr, sellerById } from "../data/sample.js";
import { useStore } from "../store.jsx";
import WishlistButton from "./WishlistButton.jsx";

export default function ProductCard({ p }) {
  const { addToCart } = useStore();
  const off = Math.round((1 - p.price / p.mrp) * 100);
  return (
    <motion.article whileHover={{ y: -6 }} className="group overflow-hidden rounded-card bg-white shadow-soft transition-shadow hover:shadow-lift">
      <div className="relative aspect-[4/5] overflow-hidden">
        <img src={p.image} alt={p.name} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-110" />
        <span className="absolute left-3 top-3 rounded-full bg-terracotta px-2.5 py-1 text-xs text-white">{off}% off</span>
        <div className="absolute right-3 top-3"><WishlistButton id={p.id} /></div>
      </div>
      <div className="space-y-1 p-4">
        <p className="text-xs text-charcoal/60">{sellerById(p.sellerId)?.brand}</p>
        <h3 className="line-clamp-1 font-sans text-base font-medium">{p.name}</h3>
        <p className="flex items-center gap-1 text-sm"><Star size={14} className="fill-terracotta text-terracotta" />{p.rating}<span className="text-charcoal/50">({p.reviews})</span></p>
        <div className="flex items-center justify-between pt-2">
          <p><span className="font-medium">{inr(p.price)}</span> <s className="text-sm text-charcoal/45">{inr(p.mrp)}</s></p>
          <motion.button whileTap={{ scale: 0.88 }} onClick={() => addToCart(p.id)} aria-label={`Add ${p.name} to cart`}
            className="grid h-9 w-9 place-items-center rounded-full bg-charcoal text-ivory transition hover:bg-terracotta"><ShoppingBag size={16} /></motion.button>
        </div>
      </div>
    </motion.article>
  );
}
