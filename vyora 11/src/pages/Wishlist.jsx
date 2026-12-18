import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard.jsx";
import { productById } from "../data/sample.js";
import { useStore } from "../store.jsx";

export default function Wishlist() {
  const { wishlist } = useStore();
  return (
    <div className="container-x py-10"><h1 className="text-4xl">Wishlist</h1>
      {wishlist.length ? <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">{wishlist.map(productById).filter(Boolean).map((p) => <ProductCard key={p.id} p={p} />)}</div>
        : <div className="mt-8"><p className="text-charcoal/60">Nothing saved yet. Tap the heart on any product.</p><Link to="/explore" className="btn-primary mt-4">Explore products</Link></div>}
    </div>
  );
}
