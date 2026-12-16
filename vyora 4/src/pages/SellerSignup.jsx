import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { categories } from "../data/sample.js";
import { useStore } from "../store.jsx";

const f = "w-full rounded-full bg-white px-4 py-2 shadow-soft";
export default function SellerSignup() {
  const { login, setStoreInfo } = useStore();
  const nav = useNavigate();
  const [logo, setLogo] = useState(null);
  return (
    <div className="container-x py-12"><h1 className="text-4xl">Open your VYORA store</h1>
      <form className="mt-8 grid max-w-3xl gap-4 sm:grid-cols-2" onSubmit={(e) => {
        e.preventDefault(); const d = Object.fromEntries(new FormData(e.target));
        setStoreInfo({ brand: d.business, story: d.about, logo }); login({ name: d.owner, email: d.email, role: "seller" }); nav("/seller");
      }}>
        <input required name="business" placeholder="Business name" aria-label="Business name" className={f} />
        <input required name="owner" placeholder="Owner name" aria-label="Owner name" className={f} />
        <input required type="email" name="email" placeholder="Email" aria-label="Email" className={f} />
        <input required type="tel" pattern="[0-9]{10}" name="phone" placeholder="10-digit phone number" aria-label="Phone number" className={f} />
        <select name="category" aria-label="Business category" className={f}>{categories.map((c) => <option key={c.name}>{c.name}</option>)}</select>
        <input type="file" accept="image/*" aria-label="Brand logo" onChange={(e) => e.target.files[0] && setLogo(URL.createObjectURL(e.target.files[0]))} className="text-sm" />
        <textarea required name="about" placeholder="Tell shoppers about your business" aria-label="Business description" className="rounded-card bg-white p-3 shadow-soft sm:col-span-2" />
        <textarea required name="address" placeholder="Business address" aria-label="Business address" className="rounded-card bg-white p-3 shadow-soft sm:col-span-2" />
        <button className="btn-primary sm:col-span-2">Create store</button>
        <p className="text-xs text-charcoal/60 sm:col-span-2">Demo mode: your details stay in this browser. Seller verification and real accounts come with the backend.</p>
      </form></div>
  );
}
