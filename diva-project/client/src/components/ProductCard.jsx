import React from "react";
import { Link } from "react-router-dom";
import { Heart, ShoppingCart } from "lucide-react";

function ProductCard({ product, wishlist, onToggleWishlist, onAddToCart }) {
  const isWishlisted = wishlist.some((item) => item._id === product._id);

  const handleAddToCartClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    // Default to the first available size in stock
    const defaultSize = product.sizes && product.sizes.length > 0 ? product.sizes[0] : "M";
    onAddToCart(product, defaultSize);
  };

  const handleWishlistClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    onToggleWishlist(product);
  };

  return (
    <div className="group relative flex flex-col w-full bg-brand-bg select-none transition-all duration-500 rounded-none border border-brand-burgundy/5 p-2">
      {/* Product Image Frame */}
      <Link to={`/product/${product._id}`} className="relative aspect-[4/5] overflow-hidden bg-brand-beige rounded-none block">
        <img
          src={product.images && product.images[0]}
          alt={product.name}
          className="w-full h-full object-cover rounded-none transition-transform duration-700 ease-out group-hover:scale-105"
        />

        {/* Out of Stock Overlay */}
        {product.stock === 0 && (
          <div className="absolute inset-0 bg-brand-bg/85 flex items-center justify-center rounded-none z-10 border border-brand-burgundy/10">
            <span className="font-sans text-[10px] tracking-[0.2em] uppercase font-bold text-brand-burgundy border-b border-brand-burgundy/40 pb-0.5">
              OUT OF STOCK
            </span>
          </div>
        )}

        {/* Quick Actions Hover Drawer */}
        <div className="absolute bottom-0 left-0 w-full bg-brand-bg border-t border-brand-burgundy/10 p-3.5 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300 flex items-center justify-between gap-3 z-20 rounded-none">
          <button
            onClick={handleAddToCartClick}
            disabled={product.stock === 0}
            className="flex-grow flex items-center justify-center gap-2 py-2 px-3 bg-brand-burgundy text-brand-bg text-[10px] uppercase tracking-wider font-semibold font-sans hover:bg-transparent hover:text-brand-burgundy border border-brand-burgundy transition-all duration-300 disabled:opacity-50 rounded-none"
          >
            <ShoppingCart className="w-3.5 h-3.5" />
            ADD TO BAG
          </button>
          
          <button
            onClick={handleWishlistClick}
            className={`w-9 h-9 border flex items-center justify-center transition-all duration-300 rounded-none ${
              isWishlisted
                ? "bg-brand-burgundy/10 border-brand-burgundy text-brand-burgundy"
                : "border-brand-burgundy/20 hover:border-brand-burgundy text-brand-burgundy"
            }`}
          >
            <Heart className={`w-4 h-4 ${isWishlisted ? "fill-brand-burgundy" : ""}`} />
          </button>
        </div>
      </Link>

      {/* Info Details Section */}
      <div className="flex flex-col gap-1.5 pt-4 pb-2 text-left px-1">
        {/* Category Label */}
        <span className="font-sans text-[9px] font-semibold text-brand-burgundy/60 tracking-[0.18em] uppercase">
          {product.category}
        </span>

        {/* Product Title */}
        <Link to={`/product/${product._id}`} className="block group/title">
          <h3 className="font-serif text-lg tracking-wide text-brand-charcoal group-hover/title:text-brand-burgundy transition-colors duration-300 line-clamp-1 font-medium">
            {product.name}
          </h3>
        </Link>

        {/* Pricing */}
        <div className="flex items-center justify-between pt-1">
          <span className="font-serif text-base font-semibold text-brand-burgundy">
            ${product.price}.00
          </span>
          <span className="font-mono text-[9px] text-brand-burgundy/50 font-bold uppercase tracking-wider">
            STOCK: {product.stock}
          </span>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
