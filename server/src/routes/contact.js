import { Router } from "express";
import rateLimit from "express-rate-limit";
import { Message } from "../models.js";
import { wrap } from "../auth.js";

const TOPICS = ["General", "Order help", "Payments and refunds", "Seller question", "Feedback", "Privacy request", "Store verification", "Orders", "Payouts and fees", "Other"];
const r = Router();
r.post("/", rateLimit({ windowMs: 15 * 60 * 1000, max: 5 }), wrap(async (req, res) => {
  const { name, email, topic, message } = req.body;
  if (!name || !/^\S+@\S+\.\S+$/.test(email || "") || String(message || "").trim().length < 10) return res.status(400).json({ error: "Please add your name, a valid email and a message of at least 10 characters" });
  await Message.create({ name: String(name).slice(0, 80), email: String(email).slice(0, 120).toLowerCase(), topic: TOPICS.includes(topic) ? topic : "General", message: String(message).trim().slice(0, 2000) });
  res.status(201).json({ ok: true });
}));
export default r;
