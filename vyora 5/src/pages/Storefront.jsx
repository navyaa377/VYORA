import { useParams, Link } from "react-router-dom";
import { products, sellerById } from "../data/sample.js";
import { useStore } from "../store.jsx";
import ProductCard from "../components/ProductCard.jsx";

export default function Storefront() {
  const { id } = useParams();
  const s = sellerById(id);
  const { following, toggleFollow, storeInfo } = useStore();
  if (!s) return <div className="container-x py-32 text-center"><h1 className="text-3xl">Store not found</h1><Link to="/" className="btn-primary mt-6">Home</Link></div>;
  const own = id === "s1"; // demo seller's customizations show on their public store
  const on = following.includes(id);
  return (<>
    <img src={(own && storeInfo.banner) || s.cover} alt="" className="h-56 w-full object-cover md:h-72" />
    <div className="container-x py-8">
      <div className="flex flex-wrap items-center gap-4"><img src={(own && storeInfo.logo) || s.avatar} alt="" className="h-20 w-20 rounded-full object-cover" />
        <div className="flex-1"><h1 className="text-4xl">{own ? storeInfo.brand : s.brand}</h1><p className="text-sm text-charcoal/60">{s.owner}, {s.city}</p></div>
        <button onClick={() => toggleFollow(id)} aria-pressed={on} className={on ? "btn-primary" : "btn-ghost"}>{on ? "Following" : "Follow"}</button></div>
      <p className="mt-4 max-w-xl text-charcoal/80">{own ? storeInfo.story : s.story}</p>
      <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">{products.filter((p) => p.sellerId === id).map((p) => <ProductCard key={p.id} p={p} />)}</div>
    </div></>);
}
