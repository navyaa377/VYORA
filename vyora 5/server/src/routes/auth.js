import { Router } from "express";
import bcrypt from "bcryptjs";
import { User, Store } from "../models.js";
import { sign, auth, wrap } from "../auth.js";

const r = Router();
const pub = (u) => ({ id: u._id, name: u.name, email: u.email, role: u.role, wishlist: u.wishlist || [], following: u.following || [] });

r.post("/register", wrap(async (req, res) => {
  const { name, email, password, business } = req.body;
  if (!name || !/^\S+@\S+\.\S+$/.test(email || "") || (password || "").length < 8) return res.status(400).json({ error: "Name, valid email and 8+ character password are required" });
  if (await User.findOne({ email: email.toLowerCase() })) return res.status(409).json({ error: "Email already registered" });
  const role = business ? "seller" : "buyer"; // admin can never be self-assigned
  const user = await User.create({ name, email, role, password: await bcrypt.hash(password, 12) });
  if (role === "seller") await Store.create({ owner: user._id, brand: business.brand, story: business.story, category: business.category, phone: business.phone, address: business.address });
  res.status(201).json({ token: sign(user), user: pub(user) });
}));

r.post("/login", wrap(async (req, res) => {
  const user = await User.findOne({ email: (req.body.email || "").toLowerCase() }).select("+password");
  if (!user || !(await bcrypt.compare(req.body.password || "", user.password))) return res.status(401).json({ error: "Incorrect email or password" });
  res.json({ token: sign(user), user: pub(user) });
}));

r.get("/me", auth(), (req, res) => res.json({ user: pub(req.user) }));
export default r;
