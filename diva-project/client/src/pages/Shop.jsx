import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { SlidersHorizontal, Search, Heart, RefreshCw } from "lucide-react";
import ProductCard from "../components/ProductCard";

function Shop({ products, wishlist, onToggleWishlist, onAddToCart, fetchProducts }) {
  const [searchParams, setSearchParams] = useSearchParams();
  
  // States
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("newest");
  const [showWishlistOnly, setShowWishlistOnly] = useState(false);
  const [filteredProducts, setFilteredProducts] = useState([]);

  // Load URL queries on mount/change
  useEffect(() => {
    const catQuery = searchParams.get("category");
    if (catQuery) {
      setCategory(catQuery);
    } else {
      setCategory("All");
    }

    const searchQuery = searchParams.get("search");
    if (searchQuery) {
      setSearch(searchQuery);
    }

    const wishlistQuery = searchParams.get("wishlist");
    if (wishlistQuery === "true") {
      setShowWishlistOnly(true);
    } else {
      setShowWishlistOnly(false);
    }
  }, [searchParams]);

  // Apply filters locally
  useEffect(() => {
    let result = [...products];

    // Category Filter
    if (category !== "All") {
      result = result.filter((p) => p.category.toLowerCase() === category.toLowerCase());
    }

    // Search Query Filter
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      );
    }

    // Wishlist Only Filter
    if (showWishlistOnly) {
      result = result.filter((p) => wishlist.some((item) => item._id === p._id));
    }

    // Price Sorting
    if (sort === "price-low") {
      result.sort((a, b) => a.price - b.price);
    } else if (sort === "price-high") {
      result.sort((a, b) => b.price - a.price);
    } else if (sort === "newest") {
      result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }

    setFilteredProducts(result);
  }, [products, category, search, sort, showWishlistOnly, wishlist]);

  const categories = ["All", "T-Shirts", "Hoodies", "Cargos", "Co-ords", "Accessories"];

  const handleCategoryChange = (cat) => {
    setCategory(cat);
    const params = new URLSearchParams(searchParams);
    if (cat === "All") {
      params.delete("category");
    } else {
      params.set("category", cat);
    }
    setSearchParams(params);
  };

  const clearFilters = () => {
    setCategory("All");
    setSearch("");
    setSort("newest");
    setShowWishlistOnly(false);
    setSearchParams({});
  };

  return (
    <div className="w-full pt-28 px-6 md:px-12 pb-24 max-w-7xl mx-auto text-left bg-brand-bg rounded-none">
      {/* Header and overview */}
      <div className="border-b border-brand-burgundy/15 pb-8 mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6 rounded-none">
        <div className="rounded-none">
          <span className="text-[10px] font-sans text-brand-burgundy tracking-[0.25em] bg-brand-beige px-3 py-1.5 uppercase w-max block font-semibold rounded-none">
            // UNISEX BOHO ARCHIVES
          </span>
          <h1 className="text-4xl md:text-5xl mt-4 mb-2 font-serif text-brand-burgundy font-light rounded-none">STREETWEAR ARCHIVE</h1>
          <p className="text-brand-charcoal/60 text-xs uppercase tracking-wider font-light rounded-none">
            {showWishlistOnly ? `MY PERSONAL WISHLIST PROTOCOL (${filteredProducts.length})` : `SYSTEM INDEXED PIECES (${filteredProducts.length})`}
          </p>
        </div>
        
        {/* Sync/reload trigger */}
        <button
          onClick={fetchProducts}
          title="Sync Catalog"
          className="flex items-center gap-2 font-sans text-[10px] tracking-widest border border-brand-burgundy/30 bg-brand-bg px-4 py-2.5 text-brand-burgundy hover:bg-brand-burgundy hover:text-brand-bg transition-all active:scale-95 duration-200 rounded-none font-semibold"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          SYNC GARMENTS
        </button>
      </div>

      {/* Control panel */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-10 rounded-none">
        {/* Filters Panel */}
        <div className="lg:col-span-1 flex flex-col gap-6 rounded-none">
          <div className="border border-brand-burgundy/10 p-6 bg-brand-bg rounded-none text-left">
            <div className="flex items-center justify-between border-b border-brand-burgundy/10 pb-4 mb-5 rounded-none">
              <span className="font-serif tracking-widest text-lg flex items-center gap-2 text-brand-burgundy rounded-none font-medium">
                <SlidersHorizontal className="w-4 h-4" />
                CONTROLS
              </span>
              {(category !== "All" || search || showWishlistOnly) && (
                <button
                  onClick={clearFilters}
                  className="font-sans text-[9px] text-brand-burgundy hover:opacity-70 transition-colors font-bold uppercase rounded-none"
                >
                  RESET_ALL
                </button>
              )}
            </div>

            {/* Search Input */}
            <div className="flex flex-col gap-2 mb-6 rounded-none">
              <label className="font-sans text-[9px] text-brand-burgundy/60 uppercase tracking-widest font-semibold rounded-none">// SEARCH CATALOG</label>
              <div className="relative rounded-none">
                <input
                  type="text"
                  placeholder="GARMENT CODE..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="bg-brand-beige border border-brand-burgundy/25 rounded-none w-full py-2.5 pl-4 pr-10 text-xs text-brand-charcoal focus:outline-none focus:border-brand-burgundy font-sans placeholder:text-brand-burgundy/30 transition-all"
                />
                <Search className="absolute right-3.5 top-3.5 w-4 h-4 text-brand-burgundy/40" />
              </div>
            </div>

            {/* Category selection */}
            <div className="flex flex-col gap-3 mb-6 rounded-none">
              <label className="font-sans text-[9px] text-brand-burgundy/60 uppercase tracking-widest font-semibold rounded-none">// BOHEMIAN ARCHIVE</label>
              <div className="flex flex-wrap lg:flex-col gap-1.5 rounded-none">
                {categories.map((cat, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleCategoryChange(cat)}
                    className={`font-sans text-[10px] uppercase tracking-widest text-left px-4 py-2.5 transition-all duration-300 rounded-none ${
                      category === cat
                        ? "bg-brand-burgundy text-brand-bg font-semibold"
                        : "text-brand-charcoal bg-brand-bg border border-brand-burgundy/15 hover:text-brand-burgundy hover:bg-brand-beige"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Wishlist toggle */}
            <div className="flex flex-col gap-3 rounded-none">
              <label className="font-sans text-[9px] text-brand-burgundy/60 uppercase tracking-widest font-semibold rounded-none">// WISHLIST</label>
              <button
                onClick={() => {
                  setShowWishlistOnly(!showWishlistOnly);
                  const params = new URLSearchParams(searchParams);
                  if (!showWishlistOnly) {
                    params.set("wishlist", "true");
                  } else {
                    params.delete("wishlist");
                  }
                  setSearchParams(params);
                }}
                className={`flex items-center justify-between font-sans text-[10px] uppercase tracking-widest px-4 py-3 border transition-all duration-300 rounded-none ${
                  showWishlistOnly
                    ? "bg-brand-burgundy/10 text-brand-burgundy border-brand-burgundy"
                    : "text-brand-charcoal bg-brand-bg border-brand-burgundy/15 hover:text-brand-burgundy hover:bg-brand-beige"
                }`}
              >
                <span className="flex items-center gap-2 rounded-none">
                  <Heart className={`w-3.5 h-3.5 ${showWishlistOnly ? "fill-brand-burgundy text-brand-burgundy" : ""}`} />
                  Wishlist Only
                </span>
                <span className="text-[9px] font-bold bg-brand-beige px-2 py-0.5 border border-brand-burgundy/10 text-brand-burgundy rounded-none">
                  {wishlist.length}
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Product Catalog Grid */}
        <div className="lg:col-span-3 flex flex-col gap-6 rounded-none">
          {/* Top sorter bar */}
          <div className="flex items-center justify-between border border-brand-burgundy/10 bg-brand-beige/50 p-4 font-sans text-[9px] tracking-wider uppercase text-brand-burgundy rounded-none">
            <span className="font-semibold">INDEXING {filteredProducts.length} PRODUCTS</span>
            <div className="flex items-center gap-2 rounded-none">
              <span className="font-semibold">SORT:</span>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="bg-brand-bg border border-brand-burgundy/25 text-brand-charcoal rounded-none px-3 py-1.5 focus:outline-none focus:border-brand-burgundy text-[9px] tracking-widest uppercase cursor-pointer transition-colors font-semibold"
              >
                <option value="newest">NEW ARRIVALS</option>
                <option value="price-low">PRICE: MIN - MAX</option>
                <option value="price-high">PRICE: MAX - MIN</option>
              </select>
            </div>
          </div>

          {/* Grid view */}
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 rounded-none">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product._id}
                  product={product}
                  wishlist={wishlist}
                  onToggleWishlist={onToggleWishlist}
                  onAddToCart={onAddToCart}
                />
              ))}
            </div>
          ) : (
            <div className="border border-brand-burgundy/10 bg-brand-beige/25 p-16 text-center flex flex-col items-center justify-center gap-5 rounded-none">
              <span className="text-brand-burgundy font-sans text-xs tracking-widest block font-bold rounded-none">// SYSTEM_ALERT</span>
              <p className="text-brand-charcoal/60 text-xs uppercase tracking-wider font-light rounded-none">No bohemian items match your criteria.</p>
              <button
                onClick={clearFilters}
                className="font-sans text-[10px] uppercase tracking-widest btn-siah-dark px-6 py-3 rounded-none font-semibold"
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Shop;
