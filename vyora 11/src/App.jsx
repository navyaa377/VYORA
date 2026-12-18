import { Routes, Route, Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import CartDrawer from "./components/CartDrawer.jsx";
import Home from "./pages/Home.jsx";
import Explore from "./pages/Explore.jsx";
import ProductDetails from "./pages/ProductDetails.jsx";
import Wishlist from "./pages/Wishlist.jsx";
import Checkout from "./pages/Checkout.jsx";
import Orders from "./pages/Orders.jsx";
import Profile from "./pages/Profile.jsx";
import Auth from "./pages/Auth.jsx";
import Storefront from "./pages/Storefront.jsx";
import SellerSignup from "./pages/SellerSignup.jsx";
import { SellerLayout, SOverview, SProducts, SOrders, SStore, SGrowth, SStories } from "./pages/Seller.jsx";
import { AdminLayout, AUsers, ASellers, AProducts, AOrders, APayments, ADisputes, AMessages, AAnalytics } from "./pages/Admin.jsx";
import RequireRole from "./components/RequireRole.jsx";
import Assistant from "./components/Assistant.jsx";
import Creators from "./pages/Creators.jsx";
import LocalGems from "./pages/LocalGems.jsx";
import { About, Contact, Support, SellerSupport, Privacy, Terms } from "./pages/Info.jsx";
import { useStore } from "./store.jsx";

// Stage 1 only has Home; every other route shows a clear placeholder
// until its stage is built (no dead links).
const Soon = () => (
  <div className="container-x py-32 text-center">
    <h1 className="text-4xl">This page arrives in the next stage</h1>
    <Link to="/" className="btn-primary mt-8">Back to home</Link>
  </div>
);

export default function App() {
  const { toast } = useStore();
  const dash = /^\/(seller|admin)/.test(useLocation().pathname);
  return (
    <>
      {!dash && <Navbar />}
      <main><Routes><Route path="/" element={<Home />} /><Route path="/explore" element={<Explore />} />
        <Route path="/categories" element={<Explore />} />
        <Route path="/categories/:name" element={<Explore />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/login" element={<Auth mode="login" />} />
        <Route path="/register" element={<Auth mode="register" />} />
        <Route path="/sell" element={<SellerSignup />} />
        <Route path="/creators" element={<Creators />} />
        <Route path="/local" element={<LocalGems />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/support" element={<Support />} />
        <Route path="/seller-support" element={<SellerSupport />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/store/:id" element={<Storefront />} />
        <Route path="/seller" element={<RequireRole role="seller"><SellerLayout /></RequireRole>}>
          <Route index element={<SOverview />} /><Route path="products" element={<SProducts />} /><Route path="orders" element={<SOrders />} />
          <Route path="store" element={<SStore />} /><Route path="growth" element={<SGrowth />} /><Route path="stories" element={<SStories />} />
        </Route>
        <Route path="/admin" element={<RequireRole role="admin"><AdminLayout /></RequireRole>}>
          <Route index element={<AUsers />} /><Route path="sellers" element={<ASellers />} /><Route path="products" element={<AProducts />} />
          <Route path="orders" element={<AOrders />} /><Route path="payments" element={<APayments />} /><Route path="disputes" element={<ADisputes />} /><Route path="messages" element={<AMessages />} /><Route path="analytics" element={<AAnalytics />} />
        </Route>
        <Route path="*" element={<Soon />} /></Routes></main>
      {!dash && <Footer />}
      <CartDrawer />
      {!dash && <Assistant />}
      <AnimatePresence>
        {toast && <motion.div role="status" initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ opacity: 0 }}
          className="fixed bottom-6 left-1/2 z-[60] -translate-x-1/2 rounded-full bg-charcoal px-5 py-3 text-sm text-ivory shadow-lift">{toast}</motion.div>}
      </AnimatePresence>
    </>
  );
}
