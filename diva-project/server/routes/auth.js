const express = require("express");
const router = express.Router();
const crypto = require("crypto");
const mongoose = require("mongoose");
const User = require("../models/User");
const { signToken } = require("../utils/jwt");
const dbFallback = require("../utils/dbFallback");

// Password Hashing Helper
function hashPassword(password) {
  return crypto.createHash("sha256").update(password).digest("hex");
}

// @route   POST /api/auth/register
// @desc    Register a new user
router.post("/register", async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ error: "Please enter all fields." });
    }

    const hashedPassword = hashPassword(password);
    const userRole = role === "admin" ? "admin" : "user";

    // MongoDB Fallback Check
    if (mongoose.connection.readyState !== 1) {
      console.log("⚠️ MongoDB offline. Running in-memory registration fallback...");
      const existingUser = dbFallback.users.find((u) => u.email === email);
      if (existingUser) {
        return res.status(400).json({ error: "User already exists in-memory with this email." });
      }

      const mockId = `mock-user-${Date.now()}`;
      const newUser = {
        _id: mockId,
        name,
        email,
        password: hashedPassword,
        role: userRole,
        createdAt: new Date()
      };

      dbFallback.users.push(newUser);
      const token = signToken({ id: mockId, name: newUser.name, email: newUser.email, role: newUser.role });

      return res.status(201).json({
        token,
        user: {
          id: mockId,
          name: newUser.name,
          email: newUser.email,
          role: newUser.role
        }
      });
    }

    // Standard MongoDB path
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ error: "User already exists with this email." });
    }

    const newUser = new User({
      name,
      email,
      password: hashedPassword,
      role: userRole
    });

    await newUser.save();

    const token = signToken({ id: newUser._id, name: newUser.name, email: newUser.email, role: newUser.role });
    res.status(201).json({
      token,
      user: {
        id: newUser._id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role
      }
    });
  } catch (err) {
    res.status(500).json({ error: "Server registration error: " + err.message });
  }
});

// @route   POST /api/auth/login
// @desc    Login user
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: "Please enter all fields." });
    }

    const hashedPassword = hashPassword(password);

    // MongoDB Fallback Check
    if (mongoose.connection.readyState !== 1) {
      console.log("⚠️ MongoDB offline. Running in-memory login fallback...");
      const user = dbFallback.users.find((u) => u.email === email);
      if (!user || user.password !== hashedPassword) {
        return res.status(400).json({ error: "Invalid email or password." });
      }

      const token = signToken({ id: user._id, name: user.name, email: user.email, role: user.role });
      return res.json({
        token,
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role
        }
      });
    }

    // Standard MongoDB path
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ error: "Invalid email or password." });
    }

    if (user.password !== hashedPassword) {
      return res.status(400).json({ error: "Invalid email or password." });
    }

    const token = signToken({ id: user._id, name: user.name, email: user.email, role: user.role });
    res.json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });
  } catch (err) {
    res.status(500).json({ error: "Server login error: " + err.message });
  }
});

module.exports = router;
