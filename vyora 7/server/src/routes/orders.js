import { Router } from "express";
import crypto from "crypto";
import Razorpay from "razorpay";
import { Order, Product, Dispute } from "../models.js";
import { auth, wrap } from "../auth.js";

const r = Router();
const rzp = () => new Razorpay({ key_id: process.env.RAZORPAY_KEY_ID, key_secret: process.env.RAZORPAY_KEY_SECRET });

// 1) Create the order. Prices and totals always come from the database, never the client.
r.post("/", auth("buyer"), wrap(async (req, res) => {
  const { items = [], address } = req.body;
  if (!items.length || !address) return res.status(400).json({ error: "Cart and delivery address are required" });
  const lines = [];
  for (const { product, qty } of items) {
    const p = await Product.findOne({ _id: product, hidden: false });
    const n = Math.floor(+qty);
    if (!p || n < 1 || p.stock < n) return res.status(400).json({ error: `${p?.name || "A product"} is unavailable in that quantity` });
    lines.push({ product: p._id, store: p.store, name: p.name, price: p.price, qty: n });
  }
  const total = lines.reduce((n, l) => n + l.price * l.qty, 0);
  const rz = await rzp().orders.create({ amount: total * 100, currency: "INR" }); // paise
  const order = await Order.create({ buyer: req.user._id, items: lines, total, address, payment: { razorpayOrderId: rz.id } });
  res.status(201).json({ order, razorpay: { orderId: rz.id, amount: rz.amount, keyId: process.env.RAZORPAY_KEY_ID } });
}));

// 2) Verify the payment signature, then mark paid and reduce stock.
r.post("/:id/verify", auth("buyer"), wrap(async (req, res) => {
  const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;
  const order = await Order.findOne({ _id: req.params.id, buyer: req.user._id, "payment.razorpayOrderId": razorpay_order_id });
  if (!order) return res.status(404).json({ error: "Order not found" });
  const expected = crypto.createHmac("sha256", process.env.RAZORPAY_KEY_SECRET).update(`${razorpay_order_id}|${razorpay_payment_id}`).digest("hex");
  const a = Buffer.from(expected), b = Buffer.from(String(razorpay_signature || ""));
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return res.status(400).json({ error: "Payment verification failed" });
  if (order.payment.status !== "paid") {
    order.payment = { ...order.payment.toObject(), status: "paid", razorpayPaymentId: razorpay_payment_id };
    await order.save();
    for (const l of order.items) await Product.updateOne({ _id: l.product }, { $inc: { stock: -l.qty } });
  }
  res.json(order);
}));

r.get("/mine", auth("buyer"), wrap(async (req, res) => res.json(await Order.find({ buyer: req.user._id, "payment.status": "paid" }).sort("-createdAt"))));
r.post("/:id/dispute", auth("buyer"), wrap(async (req, res) => {
  const issue = String(req.body.issue || "").trim().slice(0, 1000);
  if (!issue || !(await Order.exists({ _id: req.params.id, buyer: req.user._id }))) return res.status(400).json({ error: "Describe the problem for one of your orders" });
  res.status(201).json(await Dispute.create({ order: req.params.id, user: req.user._id, issue }));
}));
export default r;
