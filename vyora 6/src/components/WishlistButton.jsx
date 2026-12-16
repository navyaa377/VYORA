import { Heart } from "lucide-react";
import { motion } from "motion/react";
import { useStore } from "../store.jsx";

export default function WishlistButton({ id }) {
  const { wishlist, toggleWishlist } = useStore();
  const on = wishlist.includes(id);
  return (
    <motion.button whileTap={{ scale: 0.8 }} onClick={() => toggleWishlist(id)} aria-pressed={on}
      aria-label={on ? "Remove from wishlist" : "Add to wishlist"} className="grid h-9 w-9 place-items-center rounded-full bg-white/90 shadow-soft">
      <motion.span animate={{ scale: on ? [1, 1.35, 1] : 1 }} transition={{ duration: 0.3 }}>
        <Heart size={18} className={on ? "fill-terracotta text-terracotta" : ""} />
      </motion.span>
    </motion.button>
  );
}
