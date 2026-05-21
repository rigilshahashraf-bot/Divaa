const express = require("express");
const router = express.Router();
const mongoose = require("mongoose");
const Order = require("../models/Order");
const Product = require("../models/Product");
const { authMiddleware, adminMiddleware } = require("../middleware/auth");
const dbFallback = require("../utils/dbFallback");

// @route   POST /api/orders
// @desc    Create a new order
router.post("/", async (req, res) => {
  try {
    const { name, email, products, totalAmount, shippingAddress, userId } = req.body;
    
    if (!name || !email || !products || products.length === 0 || !totalAmount || !shippingAddress) {
      return res.status(400).json({ error: "Missing required order information." });
    }

    // MongoDB Fallback Check
    if (mongoose.connection.readyState !== 1) {
      console.log("⚠️ MongoDB offline. Creating checkout order in-memory...");
      const mockOrderId = `mock-order-${Date.now()}`;
      
      // Populate products details for receipt
      const populatedProducts = products.map((item) => {
        const prodDetails = dbFallback.products.find((p) => p._id === item.product);
        
        // Deduct local in-memory stock
        if (prodDetails) {
          prodDetails.stock = Math.max(0, prodDetails.stock - item.quantity);
        }

        return {
          product: prodDetails || { name: "Streetwear Garment", price: 49 },
          quantity: item.quantity,
          size: item.size
        };
      });

      const newOrder = {
        _id: mockOrderId,
        name,
        email,
        products: populatedProducts,
        totalAmount: Number(totalAmount),
        shippingAddress,
        status: "Pending",
        user: userId || null,
        createdAt: new Date()
      };

      dbFallback.orders.unshift(newOrder);
      return res.status(201).json(newOrder);
    }

    // Standard MongoDB path
    const orderData = {
      name,
      email,
      products,
      totalAmount: Number(totalAmount),
      shippingAddress
    };

    if (userId) {
      orderData.user = userId;
    }

    const newOrder = new Order(orderData);
    await newOrder.save();

    // Deduct database stocks
    for (const item of products) {
      await Product.findByIdAndUpdate(item.product, {
        $inc: { stock: -item.quantity }
      });
    }

    res.status(201).json(newOrder);
  } catch (err) {
    res.status(500).json({ error: "Server order creation error: " + err.message });
  }
});

// @route   GET /api/orders/my-orders
// @desc    Get logged in user's orders
router.get("/my-orders", authMiddleware, async (req, res) => {
  try {
    // MongoDB Fallback Check
    if (mongoose.connection.readyState !== 1) {
      console.log("⚠️ MongoDB offline. Retrieving client's orders from in-memory...");
      const userOrders = dbFallback.orders.filter((o) => o.user === req.user.id);
      return res.json(userOrders);
    }

    // Standard MongoDB path
    const orders = await Order.find({ user: req.user.id })
      .populate("products.product")
      .sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: "Server user orders fetch error: " + err.message });
  }
});

// @route   GET /api/orders
// @desc    Get all orders (Admin only)
router.get("/", authMiddleware, adminMiddleware, async (req, res) => {
  try {
    // MongoDB Fallback Check
    if (mongoose.connection.readyState !== 1) {
      console.log("⚠️ MongoDB offline. Retrieving all orders from in-memory...");
      return res.json(dbFallback.orders);
    }

    // Standard MongoDB path
    const orders = await Order.find({})
      .populate("products.product")
      .sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: "Server admin orders fetch error: " + err.message });
  }
});

// @route   PUT /api/orders/:id/status
// @desc    Update order status (Admin only)
router.put("/:id/status", authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const { status } = req.body;
    if (!status || !["Pending", "Processing", "Completed"].includes(status)) {
      return res.status(400).json({ error: "Invalid status value." });
    }

    // MongoDB Fallback Check
    if (mongoose.connection.readyState !== 1) {
      console.log("⚠️ MongoDB offline. Updating order status in-memory...");
      const order = dbFallback.orders.find((o) => o._id === req.params.id);
      if (!order) {
        return res.status(404).json({ error: "Order not found in-memory." });
      }

      order.status = status;
      return res.json(order);
    }

    // Standard MongoDB path
    const order = await Order.findById(req.params.id);
    if (!order) {
      return res.status(404).json({ error: "Order not found." });
    }

    order.status = status;
    await order.save();
    res.json(order);
  } catch (err) {
    res.status(500).json({ error: "Server status update error: " + err.message });
  }
});

module.exports = router;
