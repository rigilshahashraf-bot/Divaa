import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ShoppingBag, Heart, User, Search, Settings, LogOut, Menu, X } from "lucide-react";

function Navbar({ cart, wishlist, user, onLogout }) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchQuery)}`);
      setSearchQuery("");
      setSearchOpen(false);
    }
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 py-5 px-6 md:px-12 flex items-center justify-between transition-all duration-300 bg-brand-bg/95 backdrop-blur-md border-b border-brand-burgundy/10 shadow-sm rounded-none">
      {/* Brand Logo - Cormorant Garamond Serif */}
      <Link to="/" className="flex items-center gap-2 group">
        <span className="font-serif text-2xl md:text-3xl tracking-[0.2em] text-brand-burgundy group-hover:opacity-80 transition-all duration-300 font-medium">
          DIVAA
        </span>
        <span className="text-[8px] border border-brand-burgundy/20 bg-brand-beige px-2 py-0.5 font-mono text-brand-burgundy tracking-widest uppercase font-semibold rounded-none">
          UNISEX SPEC
        </span>
      </Link>

      {/* Center Nav Links - Inter Clean Sans */}
      <div className="hidden md:flex items-center gap-10 font-sans text-[11px] tracking-[0.2em] uppercase font-medium">
        <Link to="/" className="text-brand-charcoal hover:text-brand-burgundy transition-all duration-300">
          Home
        </Link>
        <Link to="/shop" className="text-brand-charcoal hover:text-brand-burgundy transition-all duration-300">
          Shop
        </Link>
        {user?.role === "admin" && (
          <Link to="/admin" className="text-brand-burgundy hover:opacity-80 flex items-center gap-1.5 transition-all duration-300 font-semibold">
            <Settings className="w-3.5 h-3.5" />
            Dashboard
          </Link>
        )}
      </div>

      {/* Right Icons */}
      <div className="flex items-center gap-5 md:gap-7 text-brand-burgundy">
        {/* Search */}
        <div className="relative">
          {searchOpen ? (
            <form onSubmit={handleSearchSubmit} className="flex items-center">
              <input
                type="text"
                placeholder="SEARCH ARCHIVE..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-brand-beige border border-brand-burgundy/25 rounded-none px-4 py-1.5 text-xs text-brand-charcoal focus:outline-none focus:border-brand-burgundy w-40 md:w-56 font-sans tracking-wider placeholder:text-brand-burgundy/40 transition-all duration-300"
                autoFocus
              />
              <button type="submit" className="absolute right-3 text-brand-burgundy/60 hover:text-brand-burgundy">
                <Search className="w-4 h-4" />
              </button>
            </form>
          ) : (
            <button onClick={() => setSearchOpen(true)} className="hover:opacity-75 transition-opacity duration-300">
              <Search className="w-4.5 h-4.5" />
            </button>
          )}
        </div>

        {/* Wishlist */}
        <Link to="/shop?wishlist=true" className="relative hover:opacity-75 transition-opacity duration-300">
          <Heart className="w-4.5 h-4.5" />
          {wishlist.length > 0 && (
            <span className="absolute -top-1.5 -right-1.5 w-3.5 h-3.5 bg-brand-burgundy text-brand-bg font-sans text-[8px] flex items-center justify-center rounded-none font-bold">
              {wishlist.length}
            </span>
          )}
        </Link>

        {/* Cart */}
        <Link to="/cart" className="relative hover:opacity-75 transition-opacity duration-300">
          <ShoppingBag className="w-4.5 h-4.5" />
          {cart.length > 0 && (
            <span className="absolute -top-1.5 -right-1.5 w-3.5 h-3.5 bg-brand-burgundy text-brand-bg font-sans text-[8px] flex items-center justify-center rounded-none font-bold">
              {cart.reduce((total, item) => total + item.quantity, 0)}
            </span>
          )}
        </Link>

        {/* Auth / Profile */}
        {user ? (
          <div className="flex items-center gap-3">
            <span className="hidden lg:inline text-[9px] font-mono text-brand-charcoal/60 font-semibold tracking-widest">
              // {user.name.toUpperCase()}
            </span>
            <button
              onClick={onLogout}
              title="Logout"
              className="hover:opacity-75 transition-opacity duration-300"
            >
              <LogOut className="w-4.5 h-4.5" />
            </button>
          </div>
        ) : (
          <Link to="/auth" className="hover:opacity-75 transition-opacity duration-300" title="Login/Signup">
            <User className="w-4.5 h-4.5" />
          </Link>
        )}

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden hover:opacity-75 transition-opacity"
        >
          {mobileMenuOpen ? <X className="w-5.5 h-5.5" /> : <Menu className="w-5.5 h-5.5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="absolute top-16 left-0 w-full bg-brand-bg border-b border-brand-burgundy/15 py-6 px-8 flex flex-col gap-5 md:hidden z-40 font-sans text-[11px] tracking-[0.2em] uppercase transition-all duration-300 shadow-md rounded-none">
          <Link to="/" onClick={() => setMobileMenuOpen(false)} className="text-brand-charcoal hover:text-brand-burgundy py-2 border-b border-brand-burgundy/5 font-semibold">
            Home
          </Link>
          <Link to="/shop" onClick={() => setMobileMenuOpen(false)} className="text-brand-charcoal hover:text-brand-burgundy py-2 border-b border-brand-burgundy/5 font-semibold">
            Shop
          </Link>
          {user?.role === "admin" && (
            <Link to="/admin" onClick={() => setMobileMenuOpen(false)} className="text-brand-burgundy hover:opacity-80 py-2 flex items-center gap-2 border-b border-brand-burgundy/5 font-semibold">
              <Settings className="w-4 h-4" />
              Admin Dashboard
            </Link>
          )}
          {user ? (
            <button
              onClick={() => {
                onLogout();
                setMobileMenuOpen(false);
              }}
              className="text-left text-brand-charcoal hover:text-brand-burgundy py-2 flex items-center gap-2 font-semibold"
            >
              <LogOut className="w-4 h-4" />
              Sign Out
            </button>
          ) : (
            <Link to="/auth" onClick={() => setMobileMenuOpen(false)} className="text-brand-charcoal hover:text-brand-burgundy py-2 flex items-center gap-2 font-semibold">
              <User className="w-4 h-4" />
              Sign In
            </Link>
          )}
        </div>
      )}
    </nav>
  );
}

export default Navbar;
