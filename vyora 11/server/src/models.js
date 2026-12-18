import mongoose from "mongoose";
const { Schema, model, Types } = mongoose;

export const User = model("User", new Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true, select: false },
  role: { type: String, enum: ["buyer", "seller", "admin"], default: "buyer" },
  following: [{ type: Types.ObjectId, ref: "Store" }],
  wishlist: [{ type: Types.ObjectId, ref: "Product" }],
  addresses: [{ label: String, text: String }],
}, { timestamps: true }));

export const Store = model("Store", new Schema({
  owner: { type: Types.ObjectId, ref: "User", unique: true },
  brand: { type: String, required: true }, story: String, category: String,
  phone: String, address: String, logo: String, banner: String,
  verified: { type: Boolean, default: false },
}, { timestamps: true }));

export const Product = model("Product", new Schema({
  store: { type: Types.ObjectId, ref: "Store", required: true, index: true },
  name: { type: String, required: true, index: "text" },
  price: { type: Number, required: true, min: 1 }, mrp: { type: Number, required: true },
  stock: { type: Number, default: 0, min: 0 }, category: String, desc: String,
  images: [String], rating: { type: Number, default: 0 }, reviewCount: { type: Number, default: 0 },
  hidden: { type: Boolean, default: false }, // admin moderation
}, { timestamps: true }));

export const Order = model("Order", new Schema({
  buyer: { type: Types.ObjectId, ref: "User", index: true },
  items: [{ product: { type: Types.ObjectId, ref: "Product" }, store: { type: Types.ObjectId, ref: "Store" }, name: String, price: Number, qty: Number }],
  total: Number, address: String,
  status: { type: Number, default: 0 }, // 0 Placed … 4 Delivered
  payment: { status: { type: String, default: "pending" }, razorpayOrderId: String, razorpayPaymentId: String },
}, { timestamps: true }));

export const Review = model("Review", new Schema({
  product: { type: Types.ObjectId, ref: "Product", index: true },
  user: { type: Types.ObjectId, ref: "User" }, name: String,
  stars: { type: Number, min: 1, max: 5 }, text: { type: String, maxlength: 1000 },
}, { timestamps: true }));

export const Dispute = model("Dispute", new Schema({
  order: { type: Types.ObjectId, ref: "Order" }, user: { type: Types.ObjectId, ref: "User" },
  issue: { type: String, maxlength: 1000 }, status: { type: String, enum: ["open", "resolved"], default: "open" },
}, { timestamps: true }));

export const Story = model("Story", new Schema({
  store: { type: Types.ObjectId, ref: "Store", index: true },
  title: { type: String, required: true, maxlength: 100 }, text: { type: String, maxlength: 600 },
  media: { type: String, required: true }, type: { type: String, enum: ["image", "video"], default: "image" },
}, { timestamps: true }));

export const Message = model("Message", new Schema({
  name: String, email: String, topic: String,
  message: { type: String, maxlength: 2000 },
  status: { type: String, enum: ["new", "done"], default: "new" },
}, { timestamps: true }));
