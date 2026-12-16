import { Routes, Route, Link } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import CartDrawer from "./components/CartDrawer.jsx";
import Home from "./pages/Home.jsx";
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
  return (
    <>
      <Navbar />
      <main><Routes><Route path="/" element={<Home />} /><Route path="*" element={<Soon />} /></Routes></main>
      <Footer />
      <CartDrawer />
      <AnimatePresence>
        {toast && <motion.div role="status" initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ opacity: 0 }}
          className="fixed bottom-6 left-1/2 z-[60] -translate-x-1/2 rounded-full bg-charcoal px-5 py-3 text-sm text-ivory shadow-lift">{toast}</motion.div>}
      </AnimatePresence>
    </>
  );
}
