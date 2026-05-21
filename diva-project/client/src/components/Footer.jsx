import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Instagram, MessageSquare, Navigation } from "lucide-react";

function Footer() {
  return (
    <footer className="w-full bg-brand-burgundy text-brand-bg py-16 px-6 md:px-12 mt-auto border-t border-brand-burgundy rounded-none">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 text-left">
        {/* Brand identity */}
        <div className="md:col-span-2 flex flex-col gap-5">
          <Link to="/" className="flex items-center gap-2 w-max">
            <span className="font-serif text-3xl tracking-[0.15em] text-brand-bg font-medium">
              DIVAA
            </span>
            <span className="text-[9px] border border-brand-bg/25 bg-brand-bg/10 px-2.5 py-0.5 font-mono text-brand-bg tracking-widest uppercase font-semibold rounded-none">
              Est. 2026
            </span>
          </Link>
          <p className="text-brand-bg/85 text-xs md:text-sm max-w-sm font-light leading-relaxed">
            Divaa represents an artistic fusion of unisex bohemian streetwear and premium editorial luxury. We craft relaxed silhouettes, rich organic cottons, and aesthetic hippie specifications designed to exists beyond traditional bounds.
          </p>
          <div className="flex items-center gap-4 mt-2">
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="w-9 h-9 bg-brand-bg/10 hover:bg-brand-bg hover:text-brand-burgundy border border-brand-bg/20 flex items-center justify-center text-brand-bg transition-all duration-300 rounded-none">
              <Instagram className="w-4 h-4" />
            </a>
            <a href="https://pinterest.com" target="_blank" rel="noreferrer" className="w-9 h-9 bg-brand-bg/10 hover:bg-brand-bg hover:text-brand-burgundy border border-brand-bg/20 flex items-center justify-center text-brand-bg transition-all duration-300 rounded-none">
              <Navigation className="w-4 h-4" />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" className="w-9 h-9 bg-brand-bg/10 hover:bg-brand-bg hover:text-brand-burgundy border border-brand-bg/20 flex items-center justify-center text-brand-bg transition-all duration-300 rounded-none">
              <MessageSquare className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Navigation links */}
        <div className="flex flex-col gap-4 font-sans text-xs uppercase tracking-widest">
          <h3 className="text-brand-bg font-serif text-lg tracking-widest">// NAV ARCHIVE</h3>
          <Link to="/" className="text-brand-bg/75 hover:text-brand-bg transition-colors duration-200 font-medium">
            Home Base
          </Link>
          <Link to="/shop" className="text-brand-bg/75 hover:text-brand-bg transition-colors duration-200 font-medium">
            Streetwear Shop
          </Link>
          <Link to="/cart" className="text-brand-bg/75 hover:text-brand-bg transition-colors duration-200 font-medium">
            Cart Overview
          </Link>
          <Link to="/auth" className="text-brand-bg/75 hover:text-brand-bg transition-colors duration-200 font-medium">
            User Terminal
          </Link>
        </div>

        {/* Newsletter / Contact */}
        <div className="flex flex-col gap-4">
          <h3 className="text-brand-bg font-serif text-lg tracking-widest">// DECODE UPDATES</h3>
          <p className="text-brand-bg/75 text-xs leading-relaxed font-light">
            Subscribe to limited release drops, private pre-orders, and VIP Paris/Seoul fashion shows.
          </p>
          <form onSubmit={(e) => e.preventDefault()} className="flex items-center relative mt-2">
            <input
              type="email"
              placeholder="ENTER EMAIL ADDRESS"
              className="bg-brand-bg/10 border border-brand-bg/25 rounded-none w-full py-2.5 pl-4 pr-10 text-xs text-brand-bg focus:outline-none focus:border-brand-bg focus:ring-1 focus:ring-brand-bg/20 font-sans placeholder:text-brand-bg/40 transition-all duration-300"
            />
            <button type="submit" className="absolute right-3.5 text-brand-bg/65 hover:text-brand-bg transition-colors">
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>

      <div className="max-w-7xl mx-auto border-t border-brand-bg/15 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 font-mono text-[10px] text-brand-bg/60">
        <p>© 2026 DIVAA CO. ALL RIGHTS ARCHIVED.</p>
        <div className="flex items-center gap-6 font-semibold">
          <span className="hover:text-brand-bg cursor-pointer transition-colors">PRIVACY_POLICY</span>
          <span className="hover:text-brand-bg cursor-pointer transition-colors">SYSTEM_SPECS</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
