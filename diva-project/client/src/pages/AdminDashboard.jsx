import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Plus, Trash2, Edit2, ShieldAlert, ShoppingCart, Users, Package, DollarSign } from "lucide-react";

function AdminDashboard({ products, onAddProduct, onUpdateProduct, onDeleteProduct, user }) {
  // Statistics States
  const [orders, setOrders] = useState([]);
  const [loadingOrders, setLoadingOrders] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
 
  // Product Form States
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("T-Shirts");
  const [images, setImages] = useState("");
  const [stock, setStock] = useState(10);
  const [featured, setFeatured] = useState(false);
  const [trending, setTrending] = useState(false);
  
  // Edit State
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      setLoadingOrders(true);
      const token = localStorage.getItem("divaa_token");
      if (!token) return;

      const res = await fetch("http://localhost:5000/api/orders", {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      if (res.ok) {
        setOrders(data);
      } else {
        setErrorMsg(data.error || "Failed to load orders console.");
      }
    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setLoadingOrders(false);
    }
  };

  const handleUpdateOrderStatus = async (orderId, newStatus) => {
    try {
      const token = localStorage.getItem("divaa_token");
      if (!token) return;

      const res = await fetch(`http://localhost:5000/api/orders/${orderId}/status`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ status: newStatus })
      });
      const data = await res.json();
      if (res.ok) {
        fetchOrders();
      } else {
        alert(data.error || "Failed to mutate status.");
      }
    } catch (err) {
      alert("Error: " + err.message);
    }
  };

  const handleSubmitProduct = async (e) => {
    e.preventDefault();
    setErrorMsg("");

    if (!name || !description || !price || !images) {
      setErrorMsg("Please populate all crucial product sectors.");
      return;
    }

    const payload = {
      name,
      description,
      price: Number(price),
      category,
      images: [images],
      sizes: ["S", "M", "L", "XL"],
      stock: Number(stock),
      featured,
      trending
    };

    try {
      if (editingId) {
        await onUpdateProduct(editingId, payload);
        setEditingId(null);
      } else {
        await onAddProduct(payload);
      }

      // Reset
      setName("");
      setDescription("");
      setPrice("");
      setImages("");
      setStock(10);
      setFeatured(false);
      setTrending(false);
    } catch (err) {
      setErrorMsg("Transaction error: " + err.message);
    }
  };

  const handleEditSetup = (prod) => {
    setEditingId(prod._id);
    setName(prod.name);
    setDescription(prod.description);
    setPrice(prod.price);
    setCategory(prod.category);
    setImages(prod.images[0]);
    setStock(prod.stock);
    setFeatured(prod.featured);
    setTrending(prod.trending);
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setName("");
    setDescription("");
    setPrice("");
    setImages("");
    setStock(10);
    setFeatured(false);
    setTrending(false);
  };

  // Dashboard Stats Calculations
  const totalSales = orders.reduce((acc, order) => order.status === "Completed" ? acc + order.totalAmount : acc, 0);
  const totalIncomingRevenue = orders.reduce((acc, order) => acc + order.totalAmount, 0);

  if (!user || user.role !== "admin") {
    return (
      <div className="pt-32 px-6 pb-24 text-center max-w-xl mx-auto flex flex-col items-center justify-center gap-4 bg-brand-bg rounded-none">
        <ShieldAlert className="w-12 h-12 text-brand-burgundy" />
        <span className="text-brand-burgundy font-sans text-xs tracking-widest font-bold rounded-none">// SECURITY_LOCKOUT</span>
        <h2 className="text-3xl uppercase font-serif text-brand-burgundy rounded-none">ADMIN PRIVILEGES REQUIRED</h2>
        <p className="text-brand-charcoal/60 text-xs rounded-none">
          Your active security token is not clear for dashboard overrides. Authenticate as administrative client to proceed.
        </p>
        <Link to="/auth" className="font-sans text-[10px] uppercase tracking-widest btn-siah-dark px-5 py-3 rounded-none font-semibold">
          Auth Terminal
        </Link>
      </div>
    );
  }

  return (
    <div className="w-full pt-28 px-6 md:px-12 pb-24 max-w-7xl mx-auto text-left bg-brand-bg rounded-none">
      {/* Header */}
      <div className="border-b border-brand-burgundy/15 pb-6 mb-10 rounded-none">
        <span className="text-[10px] font-sans text-brand-burgundy tracking-widest bg-brand-beige px-3 py-1.5 uppercase w-max block font-semibold rounded-none">// CONTROL CENTER</span>
        <h1 className="text-4xl md:text-5xl mt-3 font-serif tracking-wide text-brand-burgundy rounded-none font-light">ADMINISTRATIVE CONSOLE</h1>
      </div>

      {/* Telemetry Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-12 font-sans text-left rounded-none">
        <div className="border border-brand-burgundy/10 p-5 bg-brand-bg flex flex-col gap-2 rounded-none shadow-sm">
          <DollarSign className="w-5 h-5 text-brand-burgundy" />
          <span className="text-[9px] text-brand-burgundy/60 uppercase font-semibold rounded-none">// COMPLETED REVENUE</span>
          <span className="text-brand-burgundy text-2xl font-semibold rounded-none">${totalSales}.00</span>
        </div>
        <div className="border border-brand-burgundy/10 p-5 bg-brand-bg flex flex-col gap-2 rounded-none shadow-sm">
          <ShoppingCart className="w-5 h-5 text-brand-burgundy" />
          <span className="text-[9px] text-brand-burgundy/60 uppercase font-semibold rounded-none">// SYSTEM ORDERS</span>
          <span className="text-brand-burgundy text-2xl font-semibold rounded-none">{orders.length}</span>
        </div>
        <div className="border border-brand-burgundy/10 p-5 bg-brand-bg flex flex-col gap-2 rounded-none shadow-sm">
          <Package className="w-5 h-5 text-brand-burgundy" />
          <span className="text-[9px] text-brand-burgundy/60 uppercase font-semibold rounded-none">// INDEXED PRODUCTS</span>
          <span className="text-brand-burgundy text-2xl font-semibold rounded-none">{products.length}</span>
        </div>
        <div className="border border-brand-burgundy/10 p-5 bg-brand-bg flex flex-col gap-2 rounded-none shadow-sm">
          <Users className="w-5 h-5 text-brand-burgundy" />
          <span className="text-[9px] text-brand-burgundy/60 uppercase font-semibold rounded-none">// INCOMING PIPELINE</span>
          <span className="text-brand-burgundy text-2xl font-semibold rounded-none">${totalIncomingRevenue}.00</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 rounded-none">
        {/* Left Aspect - CRUD Form */}
        <div className="lg:col-span-1 rounded-none">
          <div className="border border-brand-burgundy/10 p-6 bg-brand-beige/50 flex flex-col gap-4 rounded-none">
            <span className="font-serif tracking-widest text-lg text-brand-burgundy border-b border-brand-burgundy/15 pb-3 block rounded-none">
              {editingId ? "MUTATE PRODUCT CAP" : "DEPLOY NEW STREETWEAR"}
            </span>

            <form onSubmit={handleSubmitProduct} className="flex flex-col gap-4 pt-4 rounded-none">
              {/* Product name */}
              <div className="flex flex-col gap-1.5 rounded-none">
                <label className="font-sans text-[9px] text-brand-burgundy/60 uppercase tracking-widest font-semibold rounded-none">// GARMENT NAME</label>
                <input
                  type="text"
                  placeholder="EX: BAMBOO_HOODED_PONCHO"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="bg-brand-bg border border-brand-burgundy/25 rounded-none w-full py-2.5 pl-4 text-xs text-brand-charcoal focus:outline-none focus:border-brand-burgundy font-sans placeholder:text-brand-burgundy/30 transition-all"
                  required
                />
              </div>

              {/* Price */}
              <div className="flex flex-col gap-1.5 rounded-none">
                <label className="font-sans text-[9px] text-brand-burgundy/60 uppercase tracking-widest font-semibold rounded-none">// PRICE VALUE ($)</label>
                <input
                  type="number"
                  placeholder="49"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  className="bg-brand-bg border border-brand-burgundy/25 rounded-none w-full py-2.5 pl-4 text-xs text-brand-charcoal focus:outline-none focus:border-brand-burgundy font-sans placeholder:text-brand-burgundy/30 transition-all"
                  required
                />
              </div>

              {/* Stock */}
              <div className="flex flex-col gap-1.5 rounded-none">
                <label className="font-sans text-[9px] text-brand-burgundy/60 uppercase tracking-widest font-semibold rounded-none">// INITIAL UNITS STOCK</label>
                <input
                  type="number"
                  placeholder="15"
                  value={stock}
                  onChange={(e) => setStock(e.target.value)}
                  className="bg-brand-bg border border-brand-burgundy/25 rounded-none w-full py-2.5 pl-4 text-xs text-brand-charcoal focus:outline-none focus:border-brand-burgundy font-sans placeholder:text-brand-burgundy/30 transition-all"
                  required
                />
              </div>

              {/* Category */}
              <div className="flex flex-col gap-1.5 rounded-none">
                <label className="font-sans text-[9px] text-brand-burgundy/60 uppercase tracking-widest font-semibold rounded-none">// SYSTEM ARCHIVE SECTOR</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="bg-brand-bg border border-brand-burgundy/25 text-brand-charcoal rounded-none w-full py-2.5 px-4 focus:outline-none focus:border-brand-burgundy text-xs tracking-widest uppercase cursor-pointer font-sans shadow-sm font-semibold"
                >
                  <option value="T-Shirts">T-Shirts</option>
                  <option value="Hoodies">Hoodies</option>
                  <option value="Cargos">Cargos</option>
                  <option value="Co-ords">Co-ords</option>
                  <option value="Accessories">Accessories</option>
                </select>
              </div>

              {/* Image URL */}
              <div className="flex flex-col gap-1.5 rounded-none">
                <label className="font-sans text-[9px] text-brand-burgundy/60 uppercase tracking-widest font-semibold rounded-none">// IMAGE DEPLOYMENT LINK</label>
                <input
                  type="text"
                  placeholder="HTTP://IMAGES.UNSPLASH.COM/..."
                  value={images}
                  onChange={(e) => setImages(e.target.value)}
                  className="bg-brand-bg border border-brand-burgundy/25 rounded-none w-full py-2.5 pl-4 text-xs text-brand-charcoal focus:outline-none focus:border-brand-burgundy font-sans placeholder:text-brand-burgundy/30 transition-all"
                  required
                />
              </div>

              {/* Description */}
              <div className="flex flex-col gap-1.5 rounded-none">
                <label className="font-sans text-[9px] text-brand-burgundy/60 uppercase tracking-widest font-semibold rounded-none">// CUSTOMER DETAILS STORY</label>
                <textarea
                  placeholder="ENTER STYLING STORIES AND CODES..."
                  rows="3"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="bg-brand-bg border border-brand-burgundy/25 rounded-none w-full py-2.5 pl-4 pr-3 text-xs text-brand-charcoal focus:outline-none focus:border-brand-burgundy font-sans placeholder:text-brand-burgundy/30 resize-none transition-all"
                  required
                />
              </div>

              {/* Highlight toggles */}
              <div className="flex items-center gap-4 mt-2 font-sans text-[9px] text-brand-burgundy uppercase font-semibold select-none rounded-none">
                <label className="flex items-center gap-1.5 cursor-pointer rounded-none">
                  <input
                    type="checkbox"
                    checked={featured}
                    onChange={(e) => setFeatured(e.target.checked)}
                    className="w-3.5 h-3.5 text-brand-burgundy bg-brand-bg border-brand-burgundy/20 focus:ring-brand-burgundy cursor-pointer rounded-none"
                  />
                  Featured Drop
                </label>
                <label className="flex items-center gap-1.5 cursor-pointer rounded-none">
                  <input
                    type="checkbox"
                    checked={trending}
                    onChange={(e) => setTrending(e.target.checked)}
                    className="w-3.5 h-3.5 text-brand-burgundy bg-brand-bg border-brand-burgundy/20 focus:ring-brand-burgundy cursor-pointer rounded-none"
                  />
                  Trending Style
                </label>
              </div>

              {errorMsg && (
                <div className="border border-red-500/50 bg-red-500/10 text-red-600 p-2.5 text-[9px] font-mono rounded-none">
                  {errorMsg}
                </div>
              )}

              {/* Submit CTA */}
              <div className="flex gap-2 mt-2 rounded-none">
                <button
                  type="submit"
                  className="flex-grow flex items-center justify-center gap-2 font-sans text-[10px] uppercase tracking-widest bg-brand-burgundy text-brand-bg hover:opacity-90 py-3.5 px-4 rounded-none transition-all font-semibold shadow-sm"
                >
                  <Plus className="w-3.5 h-3.5" />
                  {editingId ? "APPLY MUTATION" : "DEPLOY CAPSULE"}
                </button>
                {editingId && (
                  <button
                    type="button"
                    onClick={handleCancelEdit}
                    className="border border-brand-burgundy/20 bg-brand-bg font-sans text-[10px] uppercase tracking-widest text-brand-charcoal hover:border-brand-burgundy px-4 rounded-none transition-all font-semibold shadow-sm"
                  >
                    CANCEL
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>

        {/* Right Aspect - Catalog Override & Orders List */}
        <div className="lg:col-span-2 flex flex-col gap-8 rounded-none">
          {/* Active catalog overrides */}
          <div className="border border-brand-burgundy/10 p-6 bg-brand-bg rounded-none shadow-sm">
            <span className="font-serif tracking-widest text-lg text-brand-burgundy border-b border-brand-burgundy/15 pb-3 block rounded-none font-medium">
              CATALOG CONTROLS PROTOCOL
            </span>
            
            <div className="flex flex-col gap-3 mt-4 max-h-[340px] overflow-y-auto pr-2 rounded-none">
              {products.map((prod) => (
                <div key={prod._id} className="flex items-center gap-3 border-b border-brand-burgundy/10 pb-3 last:border-0 last:pb-0 rounded-none">
                  <img src={prod.images[0]} alt={prod.name} className="w-10 h-12 object-cover rounded-none bg-brand-beige flex-shrink-0 border border-brand-burgundy/10" />
                  <div className="flex-grow min-w-0 text-left rounded-none">
                    <h4 className="font-serif text-base tracking-wide truncate text-brand-charcoal rounded-none">{prod.name}</h4>
                    <p className="font-sans text-[9px] text-brand-charcoal/50 uppercase rounded-none">
                      ${prod.price} | {prod.category} | STOCK: {prod.stock}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0 rounded-none">
                    <button
                      onClick={() => handleEditSetup(prod)}
                      className="w-8 h-8 bg-brand-bg hover:bg-brand-beige text-brand-burgundy border border-brand-burgundy/20 rounded-none flex items-center justify-center transition-all"
                      title="Edit"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => onDeleteProduct(prod._id)}
                      className="w-8 h-8 bg-brand-bg hover:bg-red-50 text-red-600 border border-brand-burgundy/20 rounded-none flex items-center justify-center transition-all"
                      title="Delete"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Orders tracker */}
          <div className="border border-brand-burgundy/10 p-6 bg-brand-bg rounded-none shadow-sm">
            <span className="font-serif tracking-widest text-lg text-brand-burgundy border-b border-brand-burgundy/15 pb-3 block rounded-none font-medium">
              CLIENT ORDERS TRANSACTION LOGS
            </span>

            {loadingOrders ? (
              <p className="text-brand-burgundy/60 font-sans text-[10px] py-6 uppercase rounded-none">// DECRYPTING ORDER FLOWS...</p>
            ) : orders.length > 0 ? (
              <div className="flex flex-col gap-4 mt-4 max-h-[360px] overflow-y-auto pr-2 rounded-none">
                {orders.map((ord) => (
                  <div key={ord._id} className="border border-brand-burgundy/10 p-5 bg-brand-bg font-sans text-[10px] flex flex-col gap-2 rounded-none hover:border-brand-burgundy transition-all">
                    <div className="flex justify-between border-b border-brand-burgundy/10 pb-2 rounded-none">
                      <span className="text-brand-burgundy font-bold rounded-none">LOG_ID: {ord._id.substring(0, 10).toUpperCase()}</span>
                      <span className="text-brand-charcoal font-bold text-xs rounded-none">${ord.totalAmount}.00</span>
                    </div>

                    <div className="flex flex-col gap-1.5 text-brand-charcoal/70 text-left rounded-none">
                      <p><span className="text-brand-charcoal font-semibold">CLIENT:</span> {ord.name.toUpperCase()} ({ord.email.toUpperCase()})</p>
                      <p><span className="text-brand-charcoal font-semibold">SHIPPING:</span> {ord.shippingAddress.toUpperCase()}</p>
                      <div className="mt-1 rounded-none">
                        <span className="text-brand-charcoal font-semibold">ITEMS:</span>
                        <ul className="list-disc pl-4 flex flex-col gap-0.5 mt-1 font-light text-[9px] text-brand-charcoal/60 rounded-none">
                          {ord.products.map((item, keyIdx) => (
                            <li key={keyIdx}>
                              {item.product ? item.product.name : "DELETED GARMENT"} [x{item.quantity}] [{item.size}]
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Status updater dropdown */}
                    <div className="flex items-center justify-between border-t border-brand-burgundy/10 pt-2 mt-1 rounded-none">
                      <span className="text-brand-charcoal/60 font-semibold rounded-none">DISPATCH:</span>
                      <select
                        value={ord.status}
                        onChange={(e) => handleUpdateOrderStatus(ord._id, e.target.value)}
                        className={`bg-brand-bg border rounded-none px-3 py-1 focus:outline-none text-[9px] tracking-widest uppercase cursor-pointer font-bold transition-all ${
                          ord.status === "Completed"
                            ? "text-emerald-600 border-emerald-300 bg-emerald-50"
                            : ord.status === "Processing"
                            ? "text-brand-burgundy border-brand-burgundy/30 bg-brand-beige"
                            : "text-amber-600 border-amber-300 bg-amber-50"
                        }`}
                      >
                        <option value="Pending">PENDING</option>
                        <option value="Processing">PROCESSING</option>
                        <option value="Completed">COMPLETED</option>
                      </select>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-brand-burgundy/60 font-sans text-[10px] py-6 uppercase rounded-none">// ZERO INCOMING ORDERS DETECTED...</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
