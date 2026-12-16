import { Router } from "express";
import { User, Store, Product, Order, Dispute, Message } from "../models.js";
import { auth, wrap } from "../auth.js";

const r = Router();
r.use(auth("admin"));
r.get("/users", wrap(async (_, res) => res.json(await User.find().sort("-createdAt").limit(200))));
r.get("/stores", wrap(async (_, res) => res.json(await Store.find().populate("owner", "name email"))));
r.patch("/stores/:id/verify", wrap(async (req, res) => res.json(await Store.findByIdAndUpdate(req.params.id, { verified: true }, { new: true }))));
r.patch("/products/:id/hidden", wrap(async (req, res) => res.json(await Product.findByIdAndUpdate(req.params.id, { hidden: !!req.body.hidden }, { new: true }))));
r.get("/orders", wrap(async (_, res) => res.json(await Order.find().sort("-createdAt").limit(200))));
r.get("/analytics", wrap(async (_, res) => {
  const [users, stores, products, paid] = await Promise.all([User.countDocuments(), Store.countDocuments(), Product.countDocuments(), Order.find({ "payment.status": "paid" })]);
  res.json({ users, stores, products, orders: paid.length, gmv: paid.reduce((n, o) => n + o.total, 0) });
}));
r.get("/payments", wrap(async (_, res) => res.json(await Order.find({ "payment.razorpayOrderId": { $exists: true } }).sort("-createdAt").limit(200).select("total payment createdAt"))));
r.get("/disputes", wrap(async (_, res) => res.json(await Dispute.find().sort("-createdAt").limit(200))));
r.patch("/disputes/:id/resolve", wrap(async (req, res) => res.json(await Dispute.findByIdAndUpdate(req.params.id, { status: "resolved" }, { new: true }))));
r.get("/messages", wrap(async (_, res) => res.json(await Message.find().sort("-createdAt").limit(200))));
r.patch("/messages/:id/done", wrap(async (req, res) => res.json(await Message.findByIdAndUpdate(req.params.id, { status: "done" }, { new: true }))));
export default r;
