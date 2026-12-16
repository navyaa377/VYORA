import "dotenv/config";
import express from "express";
import mongoose from "mongoose";
import helmet from "helmet";
import cors from "cors";
import rateLimit from "express-rate-limit";
import authRoutes from "./routes/auth.js";
import catalog from "./routes/catalog.js";
import orders from "./routes/orders.js";
import admin from "./routes/admin.js";
import assistant from "./routes/assistant.js";
import contact from "./routes/contact.js";

for (const k of ["MONGODB_URI", "JWT_SECRET"]) if (!process.env[k]) { console.error(`Missing ${k} in .env`); process.exit(1); }
const app = express();
app.set("trust proxy", 1); // Render sits behind a proxy; needed for rate limiting
app.use(helmet());
app.use(cors({ origin: process.env.CLIENT_URL }));
app.use(express.json({ limit: "100kb" }));
app.get("/api/health", (_, res) => res.json({ ok: true }));
app.use("/api/auth", rateLimit({ windowMs: 15 * 60 * 1000, max: 30 }), authRoutes);
app.use("/api", catalog);
app.use("/api/orders", orders);
app.use("/api/admin", admin);
app.use("/api/assistant", assistant);
app.use("/api/contact", contact);
app.use((e, _req, res, _next) => { console.error(e); res.status(500).json({ error: "Something went wrong" }); });

await mongoose.connect(process.env.MONGODB_URI);
app.listen(process.env.PORT || 5000, () => console.log("VYORA API running"));
