import jwt from "jsonwebtoken";
import { User } from "./models.js";

export const sign = (u) => jwt.sign({ id: u._id, role: u.role }, process.env.JWT_SECRET, { expiresIn: "7d" });

// Roles are always read from the database, never trusted from the client.
export const auth = (...roles) => async (req, res, next) => {
  try {
    const token = (req.headers.authorization || "").replace("Bearer ", "");
    const { id } = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(id);
    if (!user) return res.status(401).json({ error: "Account not found" });
    if (roles.length && !roles.includes(user.role)) return res.status(403).json({ error: "Not allowed for your role" });
    req.user = user; next();
  } catch { res.status(401).json({ error: "Please log in" }); }
};
export const wrap = (fn) => (req, res, next) => fn(req, res).catch(next);

// For routes that work for everyone but can personalise for a logged-in person.
export const optionalUser = async (req) => {
  try {
    const { id } = jwt.verify((req.headers.authorization || "").replace("Bearer ", ""), process.env.JWT_SECRET);
    return await User.findById(id);
  } catch { return null; }
};
