import { useMemo, useState } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import ProductCard from "../components/ProductCard.jsx";
import { products, sellers, categories } from "../data/sample.js";

const sorts = { popular: (a, b) => b.reviews - a.reviews, low: (a, b) => a.price - b.price, high: (a, b) => b.price - a.price, newest: (a, b) => b.added - a.added };
const Sel = ({ label, value, onChange, children }) => (
  <label className="text-sm">{label}
    <select value={value} onChange={(e) => onChange(e.target.value)} className="mt-1 block w-full rounded-full bg-white px-3 py-2 shadow-soft">{children}</select>
  </label>
);

export default function Explore() {
  const { name } = useParams(); // category listing reuses this page
  const [params] = useSearchParams();
  const [q, setQ] = useState(params.get("q") || "");
  const [cat, setCat] = useState(name || "all");
  const [seller, setSeller] = useState("all");
  const [rating, setRating] = useState(0);
  const [max, setMax] = useState(5000);
  const [sort, setSort] = useState("popular");

  const list = useMemo(() => products
    .filter((p) => p.name.toLowerCase().includes(q.toLowerCase()))
    .filter((p) => cat === "all" || p.category === cat)
    .filter((p) => seller === "all" || p.sellerId === seller)
    .filter((p) => p.rating >= rating && p.price <= max)
    .sort(sorts[sort]), [q, cat, seller, rating, max, sort]);

  return (
    <div className="container-x py-10">
      <h1 className="text-4xl">{name || "Explore products"}</h1>
      <div className="mt-6 grid gap-4 rounded-card bg-sand/40 p-4 sm:grid-cols-2 lg:grid-cols-6">
        <label className="text-sm lg:col-span-2">Search
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search products" className="mt-1 block w-full rounded-full bg-white px-4 py-2 shadow-soft" /></label>
        <Sel label="Category" value={cat} onChange={setCat}><option value="all">All</option>{categories.map((c) => <option key={c.name}>{c.name}</option>)}</Sel>
        <Sel label="Seller" value={seller} onChange={setSeller}><option value="all">All</option>{sellers.map((s) => <option key={s.id} value={s.id}>{s.brand}</option>)}</Sel>
        <Sel label="Rating" value={rating} onChange={(v) => setRating(+v)}><option value={0}>Any</option><option value={4}>4★ & up</option><option value={4.5}>4.5★ & up</option></Sel>
        <Sel label="Sort by" value={sort} onChange={setSort}><option value="popular">Popularity</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option><option value="newest">Newest</option></Sel>
        <label className="text-sm sm:col-span-2 lg:col-span-3">Max price: ₹{max}
          <input type="range" min={500} max={5000} step={100} value={max} onChange={(e) => setMax(+e.target.value)} className="mt-2 block w-full accent-terracotta" /></label>
      </div>
      {list.length ? <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">{list.map((p) => <ProductCard key={p.id} p={p} />)}</div>
        : <p className="mt-12 text-center text-charcoal/60">No products match. Try widening the price or rating filter.</p>}
    </div>
  );
}
