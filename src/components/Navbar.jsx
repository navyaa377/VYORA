import { useEffect, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { Heart, Search, ShoppingBag, User, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useStore } from "../store.jsx";

const links = [
  ["Home", "/"], ["Explore", "/explore"], ["Categories", "/categories"], ["Local Gems", "/local"],
  ["Our Creators", "/creators"], ["Become a Seller", "/sell"],
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const nav = useNavigate();
  const { wishlist, cartCount, setCartOpen } = useStore();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`sticky top-0 z-40 transition-all duration-300 ${scrolled ? "bg-ivory/90 shadow-soft backdrop-blur" : "bg-transparent"}`}>
      <div className="container-x flex h-16 items-center gap-6">
        <Link to="/" className="font-display text-2xl font-semibold tracking-[0.18em]">VYORA</Link>
        <nav className="hidden items-center gap-6 text-sm xl:flex" aria-label="Main">
          {links.map(([label, to]) => (
            <NavLink key={to} to={to} end className={({ isActive }) => `transition hover:text-terracotta ${isActive ? "text-terracotta" : ""}`}>{label}</NavLink>
          ))}
        </nav>
        <form role="search" className="ml-auto hidden max-w-xs flex-1 md:block" onSubmit={(e) => { e.preventDefault(); nav("/explore?q=" + encodeURIComponent(new FormData(e.target).get("q"))); }}>
          <label className="flex items-center gap-2 rounded-full bg-white px-4 py-2 shadow-soft">
            <Search size={16} aria-hidden />
            <input name="q" className="w-full bg-transparent text-sm outline-none" placeholder="Search sarees, pottery, skincare" aria-label="Search products" />
          </label>
        </form>
        <div className="ml-auto flex items-center gap-1 md:ml-0">
          <IconBtn label="Wishlist" count={wishlist.length} onClick={() => nav("/wishlist")}><Heart size={20} /></IconBtn>
          <IconBtn label="Cart" count={cartCount} onClick={() => setCartOpen(true)}><ShoppingBag size={20} /></IconBtn>
          <IconBtn label="Profile" onClick={() => nav("/profile")}><User size={20} /></IconBtn>
          <button className="p-2 xl:hidden" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden bg-ivory xl:hidden" aria-label="Mobile">
            <div className="container-x flex flex-col gap-4 py-4">
              {links.map(([label, to]) => <Link key={to} to={to} onClick={() => setOpen(false)}>{label}</Link>)}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

function IconBtn({ label, count = 0, onClick, children }) {
  return (
    <button onClick={onClick} aria-label={label} className="relative rounded-full p-2 transition hover:bg-sand/50 active:scale-90">
      {children}
      {count > 0 && <span className="absolute -right-0.5 -top-0.5 grid h-4 min-w-4 place-items-center rounded-full bg-terracotta px-1 text-[10px] text-white">{count}</span>}
    </button>
  );
}
