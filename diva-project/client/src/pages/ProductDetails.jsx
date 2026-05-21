import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, ShoppingBag, Heart, Shield, RefreshCw } from "lucide-react";
import WhatsAppButton from "../components/WhatsAppButton";

function ProductDetails({ products, wishlist, onToggleWishlist, onAddToCart }) {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [selectedSize, setSelectedSize] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  // Load the product details on route parameter change
  useEffect(() => {
    const item = products.find((p) => p._id === id);
    if (item) {
      setProduct(item);
      if (item.sizes && item.sizes.length > 0) {
        setSelectedSize(item.sizes[0]);
      }
    }
  }, [id, products]);

  if (!product) {
    return (
      <div className="pt-32 px-6 pb-24 text-center max-w-xl mx-auto flex flex-col items-center justify-center gap-4 bg-brand-bg rounded-none">
        <span className="text-brand-burgundy font-sans text-xs tracking-widest block font-bold rounded-none">// DECODING_ERROR</span>
        <h2 className="text-3xl uppercase font-serif text-brand-burgundy rounded-none">Streetwear Product Not Found</h2>
        <p className="text-brand-charcoal/60 text-xs rounded-none">The requested garment code is not recognized by the central stock server.</p>
        <Link to="/shop" className="font-sans text-[10px] uppercase tracking-widest btn-siah-dark px-5 py-3 rounded-none font-semibold">
          Return To Shop
        </Link>
      </div>
    );
  }

  const isWishlisted = wishlist.some((item) => item._id === product._id);

  const handleAddToCart = () => {
    setErrorMsg("");
    setSuccessMsg("");
    if (!selectedSize) {
      setErrorMsg("Please select a size format before checking out.");
      return;
    }
    
    // Add multiple quantities
    for (let i = 0; i < quantity; i++) {
      onAddToCart(product, selectedSize);
    }
    
    setSuccessMsg(`Garment added to cart console (${quantity}x).`);
    setTimeout(() => setSuccessMsg(""), 3000);
  };

  return (
    <div className="w-full pt-28 px-6 md:px-12 pb-24 max-w-7xl mx-auto text-left bg-brand-bg rounded-none">
      {/* Return anchor */}
      <Link to="/shop" className="inline-flex items-center gap-2 font-sans text-[10px] uppercase tracking-[0.2em] text-brand-burgundy hover:opacity-85 transition-all mb-8 bg-brand-beige border border-brand-burgundy/15 px-4 py-2 rounded-none font-semibold">
        <ArrowLeft className="w-3.5 h-3.5" />
        Return To Streetwear Catalog
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 rounded-none">
        {/* Left Aspect - Siah Layout Portrait Frame */}
        <div className="flex flex-col gap-4 rounded-none">
          <div className="border border-brand-burgundy/10 p-2.5 rounded-none aspect-[4/5] bg-brand-beige">
            <img
              src={product.images && product.images[0]}
              alt={product.name}
              className="w-full h-full object-cover rounded-none cursor-zoom-in"
            />
          </div>
          <span className="font-mono text-[9px] text-brand-burgundy/50 text-center uppercase tracking-widest rounded-none">// UNISEX SILHOUETTE lookbook CAMPAIGN //</span>
        </div>

        {/* Right Aspect - Garment Details Panel */}
        <div className="flex flex-col gap-6 rounded-none text-left">
          {/* Header specifications */}
          <div className="rounded-none">
            <span className="text-[10px] font-sans text-brand-burgundy tracking-widest bg-brand-beige px-3 py-1 border border-brand-burgundy/10 rounded-none w-max uppercase block font-semibold">
              // ARCHIVE SKU: {product._id.substring(0, 8).toUpperCase()}
            </span>
            <h1 className="text-4xl sm:text-5xl mt-4 mb-4 font-serif leading-tight tracking-wide text-brand-burgundy rounded-none">{product.name}</h1>
            
            <div className="flex items-center gap-4 font-sans text-xs flex-wrap rounded-none">
              <span className="text-brand-charcoal text-2xl font-semibold">${product.price}.00</span>
              <span className="text-brand-burgundy/30">|</span>
              <span className="text-brand-burgundy bg-brand-beige px-3 py-1 border border-brand-burgundy/10 rounded-none uppercase tracking-widest text-[9px] font-semibold">
                {product.category}
              </span>
              <span className={`text-[9px] border font-bold px-2 py-0.5 rounded-none uppercase tracking-widest ${product.stock > 0 ? "bg-green-50 text-green-600 border-green-200" : "bg-red-50 text-red-500 border-red-200"}`}>
                {product.stock > 0 ? `${product.stock} IN STOCK` : "OUT OF STOCK"}
              </span>
            </div>
          </div>

          {/* Description */}
          <div className="border-t border-b border-brand-burgundy/10 py-5 rounded-none">
            <p className="text-brand-charcoal/80 text-xs md:text-sm font-light leading-relaxed mb-4 rounded-none">
              {product.description}
            </p>
            <div className="flex flex-wrap items-center gap-4 font-sans text-[10px] text-brand-burgundy/60 rounded-none">
              <span className="flex items-center gap-1.5 rounded-none">
                <Shield className="w-3.5 h-3.5 text-brand-burgundy" />
                AUTHENTIC BOHEMIAN FIBERS GUARANTEE
              </span>
              <span className="text-brand-burgundy/25">•</span>
              <span className="flex items-center gap-1.5 rounded-none">
                <RefreshCw className="w-3.5 h-3.5 text-brand-burgundy" />
                30-DAY EXCHANGE PROTOCOL
              </span>
            </div>
          </div>

          {/* Size Selector */}
          <div className="rounded-none">
            <div className="flex items-center justify-between mb-3 font-sans text-[10px] tracking-widest text-brand-burgundy/60 font-semibold rounded-none">
              <span>// SELECT SIZE FITMENT</span>
              <span className="underline cursor-pointer hover:opacity-75 rounded-none">SIZE MANUAL</span>
            </div>
            <div className="flex gap-3 rounded-none">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`w-12 h-12 flex items-center justify-center font-sans text-xs rounded-none border transition-all duration-300 ${
                    selectedSize === size
                      ? "bg-brand-burgundy border-transparent text-brand-bg font-semibold scale-105"
                      : "bg-brand-bg border-brand-burgundy/20 text-brand-charcoal hover:border-brand-burgundy hover:text-brand-burgundy"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity selector */}
          <div className="flex flex-col gap-2 rounded-none">
            <label className="font-sans text-[9px] text-brand-burgundy/60 uppercase tracking-widest font-semibold rounded-none">// QUANTITY UNITS ORDERED</label>
            <div className="flex items-center gap-3 rounded-none">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-10 h-10 border border-brand-burgundy/20 bg-brand-bg rounded-none flex items-center justify-center text-brand-charcoal hover:border-brand-burgundy hover:text-brand-burgundy transition-all"
              >
                -
              </button>
              <input
                type="number"
                min="1"
                max={product.stock}
                value={quantity}
                onChange={(e) => setQuantity(Math.max(1, Math.min(product.stock, Number(e.target.value))))}
                className="w-16 h-10 bg-brand-beige border border-brand-burgundy/20 text-center text-xs font-sans text-brand-charcoal focus:outline-none focus:border-brand-burgundy rounded-none font-semibold"
              />
              <button
                onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                className="w-10 h-10 border border-brand-burgundy/20 bg-brand-bg rounded-none flex items-center justify-center text-brand-charcoal hover:border-brand-burgundy hover:text-brand-burgundy transition-all"
              >
                +
              </button>
            </div>
          </div>

          {/* Alert messages */}
          {errorMsg && (
            <div className="border border-red-500/50 bg-red-500/10 text-red-600 p-3.5 text-xs font-mono rounded-none">
              {errorMsg}
            </div>
          )}
          {successMsg && (
            <div className="border border-brand-burgundy bg-brand-beige text-brand-burgundy p-3.5 text-xs font-sans rounded-none font-semibold">
              {successMsg}
            </div>
          )}

          {/* Purchase CTA controls */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-brand-burgundy/10 rounded-none">
            {/* Add to Cart */}
            <button
              onClick={handleAddToCart}
              className="flex items-center justify-center gap-2.5 font-sans text-xs uppercase tracking-widest bg-brand-burgundy text-brand-bg hover:opacity-90 py-4 px-6 rounded-none active:scale-95 transition-all duration-300 font-semibold"
            >
              <ShoppingBag className="w-4 h-4" />
              Add To Bag
            </button>

            {/* Direct WhatsApp Order */}
            <WhatsAppButton
              product={product}
              selectedSize={selectedSize}
            />

            {/* Wishlist toggle */}
            <button
              onClick={() => onToggleWishlist(product)}
              className={`sm:col-span-2 flex items-center justify-center gap-2 font-sans text-[10px] uppercase tracking-[0.2em] border py-3 rounded-none transition-all duration-300 font-semibold ${
                isWishlisted
                  ? "text-brand-burgundy border-brand-burgundy bg-brand-burgundy/5"
                  : "text-brand-charcoal bg-brand-bg border-brand-burgundy/20 hover:border-brand-burgundy"
              }`}
            >
              <Heart className={`w-3.5 h-3.5 ${isWishlisted ? "fill-brand-burgundy text-brand-burgundy" : ""}`} />
              {isWishlisted ? "GARMENT IN WISHLIST ARCHIVES" : "SECURE TO WISHLIST ARCHIVES"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
