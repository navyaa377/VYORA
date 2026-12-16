import { Router } from "express";
import multer from "multer";
import { v2 as cloudinary } from "cloudinary";
import { Product, Store, Review, Order, User, Story } from "../models.js";
import { auth, wrap } from "../auth.js";

const r = Router();
cloudinary.config({ cloud_name: process.env.CLOUDINARY_CLOUD_NAME, api_key: process.env.CLOUDINARY_API_KEY, api_secret: process.env.CLOUDINARY_API_SECRET });
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 5 * 1024 * 1024, files: 6 }, fileFilter: (_, f, cb) => cb(null, /^image\//.test(f.mimetype)) });
const myStore = (u) => Store.findOne({ owner: u._id });

// Public: search, filter, sort
r.get("/products", wrap(async (req, res) => {
  const { q, category, store, minRating, maxPrice, sort = "popular" } = req.query;
  const f = { hidden: false };
  if (q) f.$text = { $search: String(q) };
  if (category) f.category = String(category);
  if (store) f.store = String(store);
  if (minRating) f.rating = { $gte: +minRating };
  if (maxPrice) f.price = { $lte: +maxPrice };
  const order = { popular: { reviewCount: -1 }, low: { price: 1 }, high: { price: -1 }, newest: { createdAt: -1 } }[sort] || {};
  res.json(await Product.find(f).sort(order).limit(60).populate("store", "brand"));
}));
r.get("/products/:id", wrap(async (req, res) => {
  const p = await Product.findOne({ _id: req.params.id, hidden: false }).populate("store", "brand");
  if (!p) return res.status(404).json({ error: "Product not found" });
  res.json({ product: p, reviews: await Review.find({ product: p._id }).sort("-createdAt") });
}));
r.get("/stores", wrap(async (_, res) => res.json(await Store.find({ verified: true }).populate("owner", "name"))));

// Reviews: only buyers with a delivered... or placed order containing the product
r.post("/products/:id/reviews", auth("buyer"), wrap(async (req, res) => {
  const bought = await Order.exists({ buyer: req.user._id, "items.product": req.params.id });
  if (!bought) return res.status(403).json({ error: "Only customers who bought this product can review it" });
  const stars = Math.min(5, Math.max(1, +req.body.stars || 5));
  await Review.create({ product: req.params.id, user: req.user._id, name: req.user.name, stars, text: String(req.body.text || "").slice(0, 1000) });
  const all = await Review.find({ product: req.params.id });
  await Product.findByIdAndUpdate(req.params.id, { rating: +(all.reduce((n, x) => n + x.stars, 0) / all.length).toFixed(1), reviewCount: all.length });
  res.status(201).json({ ok: true });
}));

// Seller: own store + products
const own = async (req, res) => { const s = await myStore(req.user); if (!s) res.status(404).json({ error: "Create your store first" }); return s; };
r.get("/seller/store", auth("seller"), wrap(async (req, res) => { const s = await myStore(req.user); s ? res.json(s) : res.status(404).json({ error: "No store found" }); }));
r.put("/seller/store", auth("seller"), wrap(async (req, res) => {
  const { brand, story, logo, banner } = req.body;
  const patch = Object.fromEntries(Object.entries({ brand, story, logo, banner }).filter(([, v]) => typeof v === "string"));
  res.json(await Store.findOneAndUpdate({ owner: req.user._id }, patch, { new: true }));
}));
r.post("/seller/products", auth("seller"), wrap(async (req, res) => {
  const s = await own(req, res); if (!s) return;
  const { name, price, discount = 0, stock, category, desc, images } = req.body;
  res.status(201).json(await Product.create({ store: s._id, name, price, mrp: Math.round(price / (1 - Math.min(+discount, 90) / 100)), stock, category, desc, images }));
}));
r.put("/seller/products/:id", auth("seller"), wrap(async (req, res) => {
  const s = await own(req, res); if (!s) return;
  const { name, price, stock, category, desc, images, discount } = req.body;
  const patch = Object.fromEntries(Object.entries({ name, price, stock, category, desc, images }).filter(([, v]) => v !== undefined));
  if (price != null && discount != null) patch.mrp = Math.round(price / (1 - Math.min(+discount, 90) / 100));
  const p = await Product.findOneAndUpdate({ _id: req.params.id, store: s._id }, patch, { new: true });
  p ? res.json(p) : res.status(404).json({ error: "Product not found" });
}));
r.delete("/seller/products/:id", auth("seller"), wrap(async (req, res) => {
  const s = await own(req, res); if (!s) return;
  await Product.deleteOne({ _id: req.params.id, store: s._id }); res.json({ ok: true });
}));
r.get("/seller/orders", auth("seller"), wrap(async (req, res) => {
  const s = await own(req, res); if (!s) return;
  res.json(await Order.find({ "items.store": s._id, "payment.status": "paid" }).sort("-createdAt").populate("buyer", "name"));
}));
r.patch("/seller/orders/:id", auth("seller"), wrap(async (req, res) => {
  const s = await own(req, res); if (!s) return;
  const status = +req.body.status;
  if (!(status >= 0 && status <= 4)) return res.status(400).json({ error: "Invalid status" });
  const o = await Order.findOneAndUpdate({ _id: req.params.id, "items.store": s._id }, { status }, { new: true });
  o ? res.json(o) : res.status(404).json({ error: "Order not found" });
}));
r.post("/seller/upload", auth("seller"), upload.array("images", 6), wrap(async (req, res) => {
  const urls = await Promise.all((req.files || []).map((f) => new Promise((ok, no) =>
    cloudinary.uploader.upload_stream({ folder: "vyora" }, (e, x) => (e ? no(e) : ok(x.secure_url))).end(f.buffer))));
  res.json({ urls });
}));

// Creator Stories (media must be uploaded through our Cloudinary route)
const uploadMedia = multer({ storage: multer.memoryStorage(), limits: { fileSize: 50 * 1024 * 1024, files: 1 }, fileFilter: (_, f, cb) => cb(null, /^(image|video)\//.test(f.mimetype)) });
r.post("/seller/upload-media", auth("seller"), uploadMedia.single("media"), wrap(async (req, res) => {
  if (!req.file) return res.status(400).json({ error: "Upload a photo or video" });
  const x = await new Promise((ok, no) => cloudinary.uploader.upload_stream({ folder: "vyora/stories", resource_type: "auto" }, (e, out) => (e ? no(e) : ok(out))).end(req.file.buffer));
  res.json({ url: x.secure_url, type: x.resource_type === "video" ? "video" : "image" });
}));
r.get("/stories", wrap(async (_, res) => { const ids = await Store.find({ verified: true }).distinct("_id"); res.json(await Story.find({ store: { $in: ids } }).sort("-createdAt").limit(30)); }));
r.get("/seller/stories", auth("seller"), wrap(async (req, res) => { const s = await own(req, res); if (!s) return; res.json(await Story.find({ store: s._id }).sort("-createdAt")); }));
r.post("/seller/stories", auth("seller"), wrap(async (req, res) => {
  const s = await own(req, res); if (!s) return;
  const { title, text, media, type } = req.body;
  if (!title || !/^https:\/\/res\.cloudinary\.com\//.test(media || "")) return res.status(400).json({ error: "A title and an uploaded photo or video are required" });
  res.status(201).json(await Story.create({ store: s._id, title: String(title).slice(0, 100), text: String(text || "").slice(0, 600), media, type: type === "video" ? "video" : "image" }));
}));
r.delete("/seller/stories/:id", auth("seller"), wrap(async (req, res) => { const s = await own(req, res); if (!s) return; await Story.deleteOne({ _id: req.params.id, store: s._id }); res.json({ ok: true }); }));

// Buyer: wishlist + follow
r.post("/me/wishlist/:id", auth("buyer"), wrap(async (req, res) => {
  const has = req.user.wishlist.some((x) => String(x) === req.params.id);
  await User.updateOne({ _id: req.user._id }, has ? { $pull: { wishlist: req.params.id } } : { $addToSet: { wishlist: req.params.id } });
  res.json({ saved: !has });
}));
r.post("/me/follow/:storeId", auth("buyer"), wrap(async (req, res) => {
  const has = req.user.following.some((x) => String(x) === req.params.storeId);
  await User.updateOne({ _id: req.user._id }, has ? { $pull: { following: req.params.storeId } } : { $addToSet: { following: req.params.storeId } });
  res.json({ following: !has });
}));
export default r;
