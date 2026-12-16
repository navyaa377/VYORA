import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { Star } from "lucide-react";
import { productById, sellerById, inr } from "../data/sample.js";
import { useStore } from "../store.jsx";
import WishlistButton from "../components/WishlistButton.jsx";

export default function ProductDetails() {
  const { id } = useParams();
  const p = productById(id);
  const { addToCart, hasPurchased, reviews, addReview, user, trackView } = useStore();
  const [stars, setStars] = useState(5);
  const [text, setText] = useState("");
  useEffect(() => { trackView(id); }, [id]);
  if (!p) return <div className="container-x py-32 text-center"><h1 className="text-3xl">Product not found</h1><Link to="/explore" className="btn-primary mt-6">Browse products</Link></div>;
  const s = sellerById(p.sellerId);
  const list = reviews[p.id] || [];
  return (
    <div className="container-x grid gap-10 py-10 md:grid-cols-2">
      <div className="overflow-hidden rounded-card shadow-soft"><img src={p.image} alt={p.name} className="w-full object-cover" /></div>
      <div>
        <Link to={`/store/${s.id}`} className="text-sm text-terracotta">{s.brand}</Link>
        <h1 className="mt-1 text-4xl">{p.name}</h1>
        <p className="mt-2 flex items-center gap-1"><Star size={16} className="fill-terracotta text-terracotta" />{p.rating} ({p.reviews + list.length} reviews)</p>
        <p className="mt-4 text-3xl">{inr(p.price)} <s className="text-base text-charcoal/45">{inr(p.mrp)}</s></p>
        <p className="mt-4 max-w-md text-charcoal/80">{p.desc}</p>
        <div className="mt-6 flex items-center gap-3"><button className="btn-primary" onClick={() => addToCart(p.id)}>Add to cart</button><WishlistButton id={p.id} /></div>
        <h2 className="mt-12 text-2xl">Reviews</h2>
        {hasPurchased(p.id) ? (
          <form className="mt-4 space-y-3" onSubmit={(e) => { e.preventDefault(); if (!text.trim()) return; addReview(p.id, { stars, text, name: user?.name || "You" }); setText(""); }}>
            <label className="block text-sm">Your rating
              <select value={stars} onChange={(e) => setStars(+e.target.value)} className="ml-2 rounded-full bg-white px-3 py-1">{[5, 4, 3, 2, 1].map((n) => <option key={n}>{n}</option>)}</select></label>
            <textarea value={text} onChange={(e) => setText(e.target.value)} aria-label="Review" placeholder="How was it?" className="w-full rounded-card bg-white p-3 shadow-soft" />
            <button className="btn-primary">Submit review</button>
          </form>
        ) : <p className="mt-2 text-sm text-charcoal/60">Only customers who bought this product can review it.</p>}
        <ul className="mt-6 space-y-3">{list.map((r, i) => <li key={i} className="rounded-card bg-white p-4 shadow-soft"><b>{r.name}</b> · {r.stars}★<p className="text-sm">{r.text}</p></li>)}</ul>
      </div>
    </div>
  );
}
