const express = require("express");
const router = express.Router();
const mongoose = require("mongoose");
const Product = require("../models/Product");
const { authMiddleware, adminMiddleware } = require("../middleware/auth");
const dbFallback = require("../utils/dbFallback");

// @route   GET /api/products
// @desc    Get all products (with category and search filters)
router.get("/", async (req, res) => {
  try {
    const { category, search, sort } = req.query;

    // MongoDB Fallback Check
    if (mongoose.connection.readyState !== 1) {
      console.log("⚠️ MongoDB offline. Running in-memory products list fallback...");
      let list = [...dbFallback.products];

      if (category && category !== "All") {
        list = list.filter((p) => p.category === category);
      }

      if (search) {
        const q = search.toLowerCase();
        list = list.filter(
          (p) =>
            p.name.toLowerCase().includes(q) ||
            p.description.toLowerCase().includes(q)
        );
      }

      if (sort) {
        if (sort === "price-low") {
          list.sort((a, b) => a.price - b.price);
        } else if (sort === "price-high") {
          list.sort((a, b) => b.price - a.price);
        } else if (sort === "newest") {
          list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        }
      } else {
        list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      }

      return res.json(list);
    }

    // Standard MongoDB path
    let queryObj = {};

    if (category && category !== "All") {
      queryObj.category = category;
    }

    if (search) {
      queryObj.$or = [
        { name: { $regex: search, $options: "i" } },
        { description: { $regex: search, $options: "i" } }
      ];
    }

    let query = Product.find(queryObj);

    if (sort) {
      if (sort === "price-low") {
        query = query.sort({ price: 1 });
      } else if (sort === "price-high") {
        query = query.sort({ price: -1 });
      } else if (sort === "newest") {
        query = query.sort({ createdAt: -1 });
      }
    } else {
      query = query.sort({ createdAt: -1 });
    }

    const products = await query;
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: "Server product fetch error: " + err.message });
  }
});

// @route   GET /api/products/:id
// @desc    Get single product details
router.get("/:id", async (req, res) => {
  try {
    // MongoDB Fallback Check
    if (mongoose.connection.readyState !== 1) {
      const product = dbFallback.products.find((p) => p._id === req.params.id);
      if (!product) {
        return res.status(404).json({ error: "Product not found in-memory." });
      }
      return res.json(product);
    }

    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ error: "Product not found." });
    }
    res.json(product);
  } catch (err) {
    res.status(500).json({ error: "Server product detail error: " + err.message });
  }
});

// @route   POST /api/products
// @desc    Create a product (Admin only)
router.post("/", authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const { name, description, price, category, images, sizes, stock, featured, trending } = req.body;
    
    if (!name || !description || !price || !category || !images || images.length === 0) {
      return res.status(400).json({ error: "Please enter all required product details." });
    }

    // MongoDB Fallback Check
    if (mongoose.connection.readyState !== 1) {
      console.log("⚠️ MongoDB offline. Creating product in-memory...");
      const mockId = `mock-prod-${Date.now()}`;
      const newProduct = {
        _id: mockId,
        name,
        description,
        price: Number(price),
        category,
        images: Array.isArray(images) ? images : [images],
        sizes: sizes && sizes.length > 0 ? sizes : ["S", "M", "L", "XL"],
        stock: Number(stock) || 10,
        featured: !!featured,
        trending: !!trending,
        createdAt: new Date()
      };

      dbFallback.products.unshift(newProduct);
      return res.status(201).json(newProduct);
    }

    // Standard MongoDB path
    const newProduct = new Product({
      name,
      description,
      price: Number(price),
      category,
      images,
      sizes: sizes && sizes.length > 0 ? sizes : ["S", "M", "L", "XL"],
      stock: Number(stock) || 10,
      featured: !!featured,
      trending: !!trending
    });

    await newProduct.save();
    res.status(201).json(newProduct);
  } catch (err) {
    res.status(500).json({ error: "Server product create error: " + err.message });
  }
});

// @route   PUT /api/products/:id
// @desc    Update a product (Admin only)
router.put("/:id", authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const { name, description, price, category, images, sizes, stock, featured, trending } = req.body;

    // MongoDB Fallback Check
    if (mongoose.connection.readyState !== 1) {
      console.log("⚠️ MongoDB offline. Updating product in-memory...");
      const idx = dbFallback.products.findIndex((p) => p._id === req.params.id);
      if (idx === -1) {
        return res.status(404).json({ error: "Product not found in-memory." });
      }

      const existing = dbFallback.products[idx];
      const updated = {
        ...existing,
        name: name || existing.name,
        description: description || existing.description,
        price: price !== undefined ? Number(price) : existing.price,
        category: category || existing.category,
        images: images ? (Array.isArray(images) ? images : [images]) : existing.images,
        sizes: sizes || existing.sizes,
        stock: stock !== undefined ? Number(stock) : existing.stock,
        featured: featured !== undefined ? !!featured : existing.featured,
        trending: trending !== undefined ? !!trending : existing.trending
      };

      dbFallback.products[idx] = updated;
      return res.json(updated);
    }

    // Standard MongoDB path
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ error: "Product not found." });
    }

    product.name = name || product.name;
    product.description = description || product.description;
    product.price = price !== undefined ? Number(price) : product.price;
    product.category = category || product.category;
    product.images = images || product.images;
    product.sizes = sizes || product.sizes;
    product.stock = stock !== undefined ? Number(stock) : product.stock;
    product.featured = featured !== undefined ? !!featured : product.featured;
    product.trending = trending !== undefined ? !!trending : product.trending;

    await product.save();
    res.json(product);
  } catch (err) {
    res.status(500).json({ error: "Server product update error: " + err.message });
  }
});

// @route   DELETE /api/products/:id
// @desc    Delete a product (Admin only)
router.delete("/:id", authMiddleware, adminMiddleware, async (req, res) => {
  try {
    // MongoDB Fallback Check
    if (mongoose.connection.readyState !== 1) {
      console.log("⚠️ MongoDB offline. Deleting product in-memory...");
      const idx = dbFallback.products.findIndex((p) => p._id === req.params.id);
      if (idx === -1) {
        return res.status(404).json({ error: "Product not found in-memory." });
      }
      dbFallback.products.splice(idx, 1);
      return res.json({ success: true, message: "Product deleted from in-memory successfully." });
    }

    // Standard MongoDB path
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ error: "Product not found." });
    }

    await Product.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: "Product deleted successfully." });
  } catch (err) {
    res.status(500).json({ error: "Server product delete error: " + err.message });
  }
});

module.exports = router;
