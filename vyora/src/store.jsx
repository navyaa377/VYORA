import { createContext, useContext, useState, useCallback } from "react";

const Ctx = createContext(null);
export const useStore = () => useContext(Ctx);

export function StoreProvider({ children }) {
  const [wishlist, setWishlist] = useState([]);
  const [cart, setCart] = useState([]); // [{id, qty}]
  const [cartOpen, setCartOpen] = useState(false);
  const [following, setFollowing] = useState([]);
  const [toast, setToast] = useState(null);

  const notify = useCallback((msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2200);
  }, []);

  const toggle = (list, setList, id) =>
    setList(list.includes(id) ? list.filter((x) => x !== id) : [...list, id]);

  const value = {
    wishlist, following, cart, cartOpen, setCartOpen, toast,
    toggleWishlist: (id) => { toggle(wishlist, setWishlist, id); notify(wishlist.includes(id) ? "Removed from wishlist" : "Saved to wishlist"); },
    toggleFollow: (id) => { toggle(following, setFollowing, id); notify(following.includes(id) ? "Unfollowed" : "Following"); },
    addToCart: (id) => {
      setCart((c) => c.find((i) => i.id === id) ? c.map((i) => i.id === id ? { ...i, qty: i.qty + 1 } : i) : [...c, { id, qty: 1 }]);
      notify("Added to cart");
    },
    setQty: (id, qty) => setCart((c) => qty < 1 ? c.filter((i) => i.id !== id) : c.map((i) => i.id === id ? { ...i, qty } : i)),
    cartCount: cart.reduce((n, i) => n + i.qty, 0),
  };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
