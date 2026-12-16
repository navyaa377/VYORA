import { createContext, useContext, useState, useCallback } from "react";
import { products, productById, addresses as seedAddresses } from "./data/sample.js";

const Ctx = createContext(null);
export const useStore = () => useContext(Ctx);

export function StoreProvider({ children }) {
  const [wishlist, setWishlist] = useState([]);
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [following, setFollowing] = useState([]);
  const [toast, setToast] = useState(null);
  const [user, setUser] = useState(null); // demo only: no real auth until Stage 4
  const [orders, setOrders] = useState([]);
  const [reviews, setReviews] = useState({});
  const [addresses, setAddresses] = useState(seedAddresses);
  const [, bump] = useState(0); // catalog lives in sample.js; bump re-renders after edits
  const [storeInfo, setStoreInfo] = useState({ brand: "Kaarigar Looms", story: "Handwoven cotton sarees from a three-generation weaving family.", banner: null, logo: null });

  const notify = useCallback((msg) => { setToast(msg); setTimeout(() => setToast(null), 2200); }, []);
  const toggle = (list, set, id) => set(list.includes(id) ? list.filter((x) => x !== id) : [...list, id]);

  const value = {
    storeInfo, setStoreInfo: (v) => { setStoreInfo((x) => ({ ...x, ...v })); notify("Store updated"); },
    addProduct: (p) => { products.push({ rating: 0, reviews: 0, added: products.length, sellerId: "s1", ...p, id: "p" + (Date.now() % 1e6) }); bump((n) => n + 1); notify("Product added"); },
    updateProduct: (id, patch) => { Object.assign(productById(id), patch); bump((n) => n + 1); notify("Product saved"); },
    removeProduct: (id) => { products.splice(products.findIndex((p) => p.id === id), 1); setWishlist((w) => w.filter((x) => x !== id)); setCart((c) => c.filter((i) => i.id !== id)); bump((n) => n + 1); notify("Product deleted"); },
    updateOrderStatus: (id, status) => { setOrders((o) => o.map((x) => x.id === id ? { ...x, status } : x)); notify("Order status updated"); },
    wishlist, following, cart, cartOpen, setCartOpen, toast, user, orders, reviews, addresses,
    toggleWishlist: (id) => { toggle(wishlist, setWishlist, id); notify(wishlist.includes(id) ? "Removed from wishlist" : "Saved to wishlist"); },
    toggleFollow: (id) => { toggle(following, setFollowing, id); notify(following.includes(id) ? "Unfollowed" : "Following"); },
    addToCart: (id) => {
      setCart((c) => c.find((i) => i.id === id) ? c.map((i) => i.id === id ? { ...i, qty: i.qty + 1 } : i) : [...c, { id, qty: 1 }]);
      notify("Added to cart");
    },
    setQty: (id, qty) => setCart((c) => qty < 1 ? c.filter((i) => i.id !== id) : c.map((i) => i.id === id ? { ...i, qty } : i)),
    cartCount: cart.reduce((n, i) => n + i.qty, 0),
    login: (u) => { setUser(u); notify(`Welcome, ${u.name}`); },
    logout: () => { setUser(null); notify("Logged out"); },
    addAddress: (text) => setAddresses((a) => [...a, { id: "a" + (a.length + 1), label: "New", text }]),
    placeOrder: (address) => {
      const items = cart.map((i) => ({ ...i, price: productById(i.id).price }));
      const total = items.reduce((n, i) => n + i.price * i.qty, 0);
      const order = { id: "VY" + (1000 + orders.length + 1), items, total, address, date: new Date().toLocaleDateString("en-IN"), status: 0 };
      setOrders([order, ...orders]); setCart([]); notify("Order placed");
      return order;
    },
    hasPurchased: (id) => orders.some((o) => o.items.some((i) => i.id === id)),
    addReview: (id, r) => { setReviews((x) => ({ ...x, [id]: [r, ...(x[id] || [])] })); notify("Review submitted"); },
  };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
