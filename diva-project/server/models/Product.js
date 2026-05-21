const mongoose = require("mongoose");

const ProductSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  price: { type: Number, required: true },
  category: { type: String, required: true, enum: ["T-Shirts", "Hoodies", "Cargos", "Co-ords", "Accessories"] },
  images: { type: [String], required: true },
  sizes: { type: [String], default: ["S", "M", "L", "XL"] },
  stock: { type: Number, required: true, default: 10 },
  featured: { type: Boolean, default: false },
  trending: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Product", ProductSchema);
