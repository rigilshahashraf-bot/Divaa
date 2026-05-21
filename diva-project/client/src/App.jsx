import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import Auth from "./pages/Auth";
import AdminDashboard from "./pages/AdminDashboard";

function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [user, setUser] = useState(null);

  // Fetch initial products and auth state on launch
  useEffect(() => {
    fetchProducts();
    
    // Auto-login from local storage
    const token = localStorage.getItem("divaa_token");
    const storedUser = localStorage.getItem("divaa_user");
    if (token && storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/products");
      const data = await res.json();
      if (res.ok) {
        setProducts(data);
      } else {
        console.error("Failed to load catalog:", data.error);
      }
    } catch (err) {
      console.error("Catalog server error:", err);
    }
  };

  // Reusable CRUD Actions for AdminDashboard
  const handleAddProduct = async (payload) => {
    try {
      const token = localStorage.getItem("divaa_token");
      const res = await fetch("http://localhost:5000/api/products", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (res.ok) {
        setProducts([data, ...products]);
      } else {
        throw new Error(data.error);
      }
    } catch (err) {
      alert("Error adding garment: " + err.message);
      throw err;
    }
  };

  const handleUpdateProduct = async (id, payload) => {
    try {
      const token = localStorage.getItem("divaa_token");
      const res = await fetch(`http://localhost:5000/api/products/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (res.ok) {
        setProducts(products.map((p) => (p._id === id ? data : p)));
      } else {
        throw new Error(data.error);
      }
    } catch (err) {
      alert("Error updating garment: " + err.message);
      throw err;
    }
  };

  const handleDeleteProduct = async (id) => {
    if (!window.confirm("Are you sure you want to delete this streetwear garment?")) return;
    try {
      const token = localStorage.getItem("divaa_token");
      const res = await fetch(`http://localhost:5000/api/products/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) {
        setProducts(products.filter((p) => p._id !== id));
      } else {
        const data = await res.json();
        throw new Error(data.error);
      }
    } catch (err) {
      alert("Error deleting garment: " + err.message);
    }
  };

  // Cart operations
  const handleAddToCart = (product, size) => {
    setCart((prevCart) => {
      // Find if product with same size is already in cart
      const existingIdx = prevCart.findIndex(
        (item) => item._id === product._id && item.selectedSize === size
      );

      if (existingIdx > -1) {
        const updatedCart = [...prevCart];
        updatedCart[existingIdx].quantity += 1;
        return updatedCart;
      } else {
        return [...prevCart, { ...product, selectedSize: size, quantity: 1 }];
      }
    });
  };

  const handleUpdateQuantity = (productId, size, newQty) => {
    if (newQty < 1) return;
    setCart((prevCart) =>
      prevCart.map((item) =>
        item._id === productId && item.selectedSize === size
          ? { ...item, quantity: newQty }
          : item
      )
    );
  };

  const handleRemoveFromCart = (productId, size) => {
    setCart((prevCart) =>
      prevCart.filter((item) => !(item._id === productId && item.selectedSize === size))
    );
  };

  const handleClearCart = () => {
    setCart([]);
  };

  // Wishlist operations
  const handleToggleWishlist = (product) => {
    setWishlist((prevWishlist) => {
      const exists = prevWishlist.some((item) => item._id === product._id);
      if (exists) {
        return prevWishlist.filter((item) => item._id !== product._id);
      } else {
        return [...prevWishlist, product];
      }
    });
  };

  // Auth operations
  const handleLoginSuccess = (userData) => {
    setUser(userData);
  };

  const handleLogout = () => {
    localStorage.removeItem("divaa_token");
    localStorage.removeItem("divaa_user");
    setUser(null);
    window.location.href = "/";
  };

  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-brand-bg relative">
        {/* Navbar */}
        <Navbar
          cart={cart}
          wishlist={wishlist}
          user={user}
          onLogout={handleLogout}
        />

        {/* Dynamic Pages viewport */}
        <main className="flex-grow">
          <Routes>
            <Route
              path="/"
              element={
                <Home
                  products={products}
                  wishlist={wishlist}
                  onToggleWishlist={handleToggleWishlist}
                  onAddToCart={handleAddToCart}
                />
              }
            />
            <Route
              path="/shop"
              element={
                <Shop
                  products={products}
                  wishlist={wishlist}
                  onToggleWishlist={handleToggleWishlist}
                  onAddToCart={handleAddToCart}
                  fetchProducts={fetchProducts}
                />
              }
            />
            <Route
              path="/products/:id"
              element={
                <ProductDetails
                  products={products}
                  wishlist={wishlist}
                  onToggleWishlist={handleToggleWishlist}
                  onAddToCart={handleAddToCart}
                />
              }
            />
            <Route
              path="/cart"
              element={
                <Cart
                  cart={cart}
                  onUpdateQuantity={handleUpdateQuantity}
                  onRemoveFromCart={handleRemoveFromCart}
                  onClearCart={handleClearCart}
                  user={user}
                />
              }
            />
            <Route
              path="/auth"
              element={<Auth onLoginSuccess={handleLoginSuccess} />}
            />
            <Route
              path="/admin"
              element={
                <AdminDashboard
                  products={products}
                  onAddProduct={handleAddProduct}
                  onUpdateProduct={handleUpdateProduct}
                  onDeleteProduct={handleDeleteProduct}
                  user={user}
                />
              }
            />
            {/* Fallback route */}
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </Router>
  );
}

export default App;
