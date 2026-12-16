import { createContext, useContext, useState, useCallback, useEffect } from "react";
import { products, productById, addresses as seedAddresses } from "./data/sample.js";
import { api, setToken, LIVE, loadCatalog, loadRazorpay, normOrder } from "./api.js";

const Ctx = createContext(null);
export const useStore = () => useContext(Ctx);

export function StoreProvider({ children }) {
  const [wishlist, setWishlist] = useState([]);
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [following, setFollowing] = useState([]);
  const [toast, setToast] = useState(null);
  const [user, setUser] = useState(null);
  const [orders, setOrders] = useState([]);
  const [reviews, setReviews] = useState({});
  const [addresses, setAddresses] = useState(seedAddresses);
  const [, bump] = useState(0);
  const [myStoreId, setMyStoreId] = useState(null);
  const [viewed, setViewed] = useState([]);
  const [storeInfo, setStoreInfo] = useState({ brand: "Kaarigar Looms", story: "Handwoven cotton sarees from a three-generation weaving family.", banner: null, logo: null });

  const notify = useCallback((msg) => { setToast(msg); setTimeout(() => setToast(null), 2600); }, []);
  const fail = (e) => notify(e.message || "Something went wrong");
  const toggle = (list, set, id) => set(list.includes(id) ? list.filter((x) => x !== id) : [...list, id]);
  const refresh = async () => { await loadCatalog(); bump((n) => n + 1); };
  const applyUser = (u) => {
    setUser(u);
    if (u.wishlist) setWishlist(u.wishlist.map(String));
    if (u.following) setFollowing(u.following.map(String));
  };

  // Live mode: load the catalog and restore the session on first load.
  useEffect(() => {
    if (!LIVE) return;
    refresh().catch(() => notify("Could not reach the server, showing no products"));
    if (sessionStorage.getItem("vyora_token")) api("/auth/me").then((d) => applyUser(d.user)).catch(() => setToken(null));
  }, []);

  // Live mode: load this user's orders (and the seller's store).
  useEffect(() => {
    if (!LIVE || !user) return;
    if (user.role === "buyer") api("/orders/mine").then((l) => setOrders(l.map((o) => normOrder(o)))).catch(fail);
    if (user.role === "seller") api("/seller/store").then(async (s) => {
      setMyStoreId(s._id); setStoreInfo((x) => ({ ...x, brand: s.brand, story: s.story || "" }));
      setOrders((await api("/seller/orders")).map((o) => normOrder(o, s._id)));
    }).catch(fail);
  }, [user?.id, user?.role]);

  const value = {
    wishlist, following, cart, cartOpen, setCartOpen, toast, user, orders, reviews, addresses, storeInfo, myStoreId, notify, viewed,
    cartCount: cart.reduce((n, i) => n + i.qty, 0),
    trackView: (id) => setViewed((v) => v.includes(id) ? v : [id, ...v].slice(0, 20)),
    toggleWishlist: (id) => {
      toggle(wishlist, setWishlist, id); notify(wishlist.includes(id) ? "Removed from wishlist" : "Saved to wishlist");
      if (LIVE && user?.role === "buyer") api(`/me/wishlist/${id}`, { method: "POST" }).catch(fail);
    },
    toggleFollow: (id) => {
      toggle(following, setFollowing, id); notify(following.includes(id) ? "Unfollowed" : "Following");
      if (LIVE && user?.role === "buyer") api(`/me/follow/${id}`, { method: "POST" }).catch(fail);
    },
    addToCart: (id) => {
      setCart((c) => c.find((i) => i.id === id) ? c.map((i) => i.id === id ? { ...i, qty: i.qty + 1 } : i) : [...c, { id, qty: 1 }]);
      notify("Added to cart");
    },
    setQty: (id, qty) => setCart((c) => qty < 1 ? c.filter((i) => i.id !== id) : c.map((i) => i.id === id ? { ...i, qty } : i)),
    login: (u) => { applyUser(u); notify(`Welcome, ${u.name}`); },
    logout: () => { setToken(null); setUser(null); setOrders([]); setMyStoreId(null); if (LIVE) { setWishlist([]); setFollowing([]); } notify("Logged out"); },
    addAddress: (text) => setAddresses((a) => [...a, { id: "a" + (a.length + 1), label: "New", text }]),

    // Demo checkout (no server)
    placeOrder: (address) => {
      const items = cart.map((i) => ({ ...i, price: productById(i.id).price }));
      const total = items.reduce((n, i) => n + i.price * i.qty, 0);
      const order = { id: "VY" + (1000 + orders.length + 1), items, total, address, date: new Date().toLocaleDateString("en-IN"), status: 0 };
      setOrders([order, ...orders]); setCart([]); notify("Order placed");
      return order;
    },
    // Live checkout: server creates the order, Razorpay takes payment, server verifies the signature.
    checkout: async (address) => {
      const { order, razorpay } = await api("/orders", { method: "POST", body: { items: cart.map((i) => ({ product: i.id, qty: i.qty })), address: address.text } });
      await loadRazorpay();
      await new Promise((resolve, reject) => new window.Razorpay({
        key: razorpay.keyId, amount: razorpay.amount, currency: "INR", name: "VYORA", order_id: razorpay.orderId,
        prefill: { name: user?.name, email: user?.email },
        handler: async (r) => {
          try { const paid = await api(`/orders/${order._id}/verify`, { method: "POST", body: r }); setCart([]); setOrders((o) => [normOrder(paid), ...o]); refresh(); notify("Payment confirmed"); resolve(); }
          catch (e) { reject(e); }
        },
        modal: { ondismiss: () => reject(new Error("Payment cancelled")) },
      }).open());
    },
    hasPurchased: (id) => orders.some((o) => o.items.some((i) => i.id === id)),
    addReview: (id, r) => {
      const add = () => { setReviews((x) => ({ ...x, [id]: [r, ...(x[id] || [])] })); notify("Review submitted"); };
      LIVE ? api(`/products/${id}/reviews`, { method: "POST", body: { stars: r.stars, text: r.text } }).then(add).catch(fail) : add();
    },

    // Seller + admin actions
    setStoreInfo: (v) => {
      setStoreInfo((x) => ({ ...x, ...v }));
      LIVE ? api("/seller/store", { method: "PUT", body: { brand: v.brand, story: v.story } }).then(() => { refresh(); notify("Store updated"); }).catch(fail) : notify("Store updated");
    },
    addProduct: async (p) => {
      if (LIVE) { try { await api("/seller/products", { method: "POST", body: p }); await refresh(); notify("Product added"); } catch (e) { fail(e); } return; }
      products.push({ rating: 0, reviews: 0, added: products.length, sellerId: "s1", ...p, id: "p" + (Date.now() % 1e6) }); bump((n) => n + 1); notify("Product added");
    },
    updateProduct: async (id, patch) => {
      if (LIVE) { try { await api(`/seller/products/${id}`, { method: "PUT", body: patch }); await refresh(); notify("Product saved"); } catch (e) { fail(e); } return; }
      Object.assign(productById(id), patch); bump((n) => n + 1); notify("Product saved");
    },
    removeProduct: async (id) => {
      if (LIVE) {
        try { user?.role === "admin" ? await api(`/admin/products/${id}/hidden`, { method: "PATCH", body: { hidden: true } }) : await api(`/seller/products/${id}`, { method: "DELETE" }); await refresh(); notify("Product removed"); } catch (e) { fail(e); }
        return;
      }
      products.splice(products.findIndex((p) => p.id === id), 1); setWishlist((w) => w.filter((x) => x !== id)); setCart((c) => c.filter((i) => i.id !== id)); bump((n) => n + 1); notify("Product deleted");
    },
    updateOrderStatus: (id, status) => {
      const done = () => { setOrders((o) => o.map((x) => x.id === id ? { ...x, status } : x)); notify("Order status updated"); };
      LIVE ? api(`/seller/orders/${id}`, { method: "PATCH", body: { status } }).then(done).catch(fail) : done();
    },
  };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
