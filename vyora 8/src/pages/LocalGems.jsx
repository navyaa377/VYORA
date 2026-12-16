import { useState } from "react";
import { sellers, products } from "../data/sample.js";
import SellerCard from "../components/SellerCard.jsx";
import ProductCard from "../components/ProductCard.jsx";

export default function LocalGems() {
  const cities = [...new Set(sellers.map((s) => s.city))].sort();
  const [pick, setPick] = useState("");
  const city = pick || cities[0];
  const shops = sellers.filter((s) => s.city === city);
  const items = products.filter((p) => shops.some((s) => s.id === p.sellerId));
  return (
    <div className="container-x py-10">
      <h1 className="text-4xl">Local Gems</h1>
      <p className="mt-2 max-w-lg text-charcoal/70">Find small businesses and products from your city.</p>
      {cities.length ? (<>
        <label className="mt-6 block max-w-xs text-sm">Your city
          <select value={city} onChange={(e) => setPick(e.target.value)} className="mt-1 block w-full rounded-full bg-white px-4 py-2 shadow-soft">{cities.map((c) => <option key={c}>{c}</option>)}</select></label>
        <h2 className="mt-10 text-2xl">Brands in {city}</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-4">{shops.map((s) => <SellerCard key={s.id} s={s} />)}</div>
        {items.length > 0 && <><h2 className="mt-12 text-2xl">Products from {city}</h2>
          <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">{items.map((p) => <ProductCard key={p.id} p={p} />)}</div></>}
      </>) : <p className="mt-8 text-charcoal/60">No brands to show yet.</p>}
    </div>
  );
}
