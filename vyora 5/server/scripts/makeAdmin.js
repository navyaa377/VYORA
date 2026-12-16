// usage: node scripts/makeAdmin.js you@example.com  (user must already be registered)
import "dotenv/config";
import mongoose from "mongoose";
import { User } from "../src/models.js";
await mongoose.connect(process.env.MONGODB_URI);
const u = await User.findOneAndUpdate({ email: (process.argv[2] || "").toLowerCase() }, { role: "admin" });
console.log(u ? "Promoted to admin" : "No user with that email");
process.exit(0);
