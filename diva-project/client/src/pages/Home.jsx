import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, ArrowRight, Shield, Award, Clock } from "lucide-react";
import ProductCard from "../components/ProductCard";

function Home({ products, wishlist, onToggleWishlist, onAddToCart }) {
  // Select some products for homepage showcases
  const featured = products.filter((p) => p.featured).slice(0, 4);
  const trending = products.filter((p) => p.trending).slice(0, 4);
  const newArrivals = [...products].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 4);

  const collections = [
    { name: "BOHEMIAN CO-ORDS", count: "12 PIECES", path: "/shop?category=Co-ords", img: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=800&auto=format&fit=crop" },
    { name: "RELAXED CARGOS", count: "8 PIECES", path: "/shop?category=Cargos", img: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?q=80&w=800&auto=format&fit=crop" },
    { name: "UNISEX T-SHIRTS", count: "15 PIECES", path: "/shop?category=T-Shirts", img: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=800&auto=format&fit=crop" }
  ];

  const gallery = [
    "https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1483389127117-b6a2102724ae?q=80&w=600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?q=80&w=600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1509319117193-57bab727e09d?q=80&w=600&auto=format&fit=crop"
  ];

  return (
    <div className="w-full pt-16 bg-brand-bg rounded-none text-left">
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[92vh] flex flex-col items-center justify-center px-6 md:px-12 py-16 overflow-hidden bg-brand-beige border-b border-brand-burgundy/10 rounded-none">
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center rounded-none">
          
          {/* Left Text Detail */}
          <div className="lg:col-span-7 flex flex-col gap-6 text-left rounded-none">
            <span className="text-[10px] font-sans tracking-[0.3em] uppercase text-brand-burgundy font-semibold border-b border-brand-burgundy/20 pb-1.5 w-max rounded-none">
              // BOHEMIAN COUTURE & STREETWEAR SPEC //
            </span>
            
            <h1 className="text-5xl sm:text-6xl md:text-8xl font-serif text-brand-burgundy font-light leading-[1.05] tracking-wide rounded-none">
              Wear Beyond <br />
              <span className="font-normal italic text-brand-charcoal">All Limits</span>
            </h1>

            <p className="text-brand-charcoal/80 font-sans text-xs md:text-sm max-w-lg uppercase tracking-widest font-light leading-relaxed rounded-none">
              Oversized unisex silhouettes & luxurious hippie linens engineered for modern bohemian subcultures. Ethically created in limited quantities.
            </p>

            <div className="flex gap-4 pt-4 rounded-none">
              <Link
                to="/shop"
                className="btn-siah-dark font-sans text-[10px] uppercase tracking-[0.2em] py-4 px-8 font-semibold rounded-none text-center"
              >
                ENTER ARCHIVES
              </Link>
              <a
                href="#collections"
                className="btn-siah-light font-sans text-[10px] uppercase tracking-[0.2em] py-4 px-8 font-semibold rounded-none text-center"
              >
                VIEW LOOKBOOK
              </a>
            </div>
          </div>

          {/* Right Image lookbook block */}
          <div className="lg:col-span-5 relative w-full h-[500px] border border-brand-burgundy/15 bg-brand-bg/50 p-2 rounded-none">
            <img
              src="https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=800&auto=format&fit=crop"
              alt="Unisex hippie streetwear collection"
              className="w-full h-full object-cover rounded-none brightness-[0.98]"
            />
            <div className="absolute bottom-6 right-6 bg-brand-bg border border-brand-burgundy/15 p-4 max-w-xs text-left rounded-none shadow-sm">
              <span className="font-mono text-[9px] text-brand-burgundy font-bold block tracking-wider uppercase">// ARTISTIC FIT</span>
              <p className="font-sans text-[10px] text-brand-charcoal/85 leading-relaxed mt-1">
                Relaxed silhouettes crafted with soft pre-shrunk combed organic threads.
              </p>
            </div>
          </div>
        </div>

        {/* Scrolling traditional luxury text ribbon */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden whitespace-nowrap py-3.5 border-t border-brand-burgundy/10 bg-brand-bg rounded-none">
          <div className="inline-block animate-marquee-siah font-serif text-sm italic tracking-[0.2em] text-brand-burgundy uppercase rounded-none">
            UNISEX HEAVYWEIGHT BOHO SILHOUETTES • RELAXED COTTON LINENS • DESIGNED FOR RADICAL COMFORT • ETHICALLY HARVESTED • DIVAA SPECIFICATION • UNISEX HEAVYWEIGHT BOHO SILHOUETTES • RELAXED COTTON LINENS • DESIGNED FOR RADICAL COMFORT • ETHICALLY HARVESTED • DIVAA SPECIFICATION
          </div>
        </div>
      </section>

      {/* 2. FEATURED COLLECTIONS */}
      <section id="collections" className="py-24 px-6 md:px-12 max-w-7xl mx-auto rounded-none">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4 rounded-none">
          <div>
            <span className="text-[10px] font-sans text-brand-burgundy tracking-[0.25em] uppercase font-semibold border-b border-brand-burgundy/20 pb-1 rounded-none">// STYLING ARCHIVES</span>
            <h2 className="text-4xl md:text-5xl mt-4 font-serif text-brand-burgundy rounded-none">FEATURED LOOKBOOKS</h2>
          </div>
          <Link to="/shop" className="font-sans text-[10px] uppercase tracking-widest text-brand-burgundy hover:opacity-85 flex items-center gap-1.5 transition-all font-semibold rounded-none">
            Explore All Drops <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 rounded-none">
          {collections.map((col, idx) => (
            <div
              key={idx}
              className="group relative border border-brand-burgundy/10 p-2.5 hover:border-brand-burgundy/25 transition-all duration-500 bg-brand-bg rounded-none"
            >
              <div className="aspect-[3/4] overflow-hidden bg-brand-beige rounded-none">
                <img
                  src={col.img}
                  alt={col.name}
                  className="w-full h-full object-cover transform scale-100 group-hover:scale-105 transition-transform duration-700 ease-out brightness-[0.96]"
                />
              </div>
              <div className="pt-5 flex items-end justify-between px-1 rounded-none">
                <div>
                  <span className="font-mono text-[9px] text-brand-burgundy/60 tracking-wider block rounded-none">{col.count}</span>
                  <h3 className="font-serif text-2xl tracking-wide text-brand-charcoal mt-1 rounded-none">
                    {col.name}
                  </h3>
                </div>
                <Link 
                  to={col.path}
                  className="w-9 h-9 bg-brand-burgundy text-brand-bg hover:bg-transparent hover:text-brand-burgundy border border-brand-burgundy flex items-center justify-center transition-all duration-300 rounded-none"
                >
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. NEW ARRIVALS */}
      <section className="py-24 border-t border-brand-burgundy/10 bg-brand-bg rounded-none">
        <div className="max-w-7xl mx-auto px-6 md:px-12 rounded-none">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4 rounded-none">
            <div>
              <span className="text-[10px] font-sans text-brand-burgundy tracking-[0.25em] uppercase font-semibold border-b border-brand-burgundy/20 pb-1 rounded-none">// PRIVATE STOCK DISPATCH</span>
              <h2 className="text-4xl md:text-5xl mt-4 font-serif text-brand-burgundy rounded-none">NEW BOHEMIAN CODES</h2>
            </div>
            <Link to="/shop" className="font-sans text-[10px] uppercase tracking-widest text-brand-burgundy hover:opacity-85 flex items-center gap-1.5 transition-all font-semibold rounded-none">
              Explore Store <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 rounded-none">
            {newArrivals.length > 0 ? (
              newArrivals.map((product) => (
                <ProductCard
                  key={product._id}
                  product={product}
                  wishlist={wishlist}
                  onToggleWishlist={onToggleWishlist}
                  onAddToCart={onAddToCart}
                />
              ))
            ) : (
              <p className="text-brand-burgundy/60 text-xs font-mono col-span-full py-8 text-center rounded-none">// SYSTEM LOADING RELEASES...</p>
            )}
          </div>
        </div>
      </section>

      {/* 4. TRENDING FITS */}
      <section className="py-24 border-t border-brand-burgundy/10 bg-brand-beige rounded-none">
        <div className="max-w-7xl mx-auto px-6 md:px-12 rounded-none">
          <div className="mb-16 text-left rounded-none">
            <span className="text-[10px] font-sans text-brand-burgundy tracking-[0.25em] uppercase font-semibold border-b border-brand-burgundy/20 pb-1 rounded-none">// WORLDWIDE TREND INDEX</span>
            <h2 className="text-4xl md:text-5xl mt-4 font-serif text-brand-burgundy rounded-none">TRENDING RELAXED SILHOUETTES</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 rounded-none">
            {trending.length > 0 ? (
              trending.map((product) => (
                <ProductCard
                  key={product._id}
                  product={product}
                  wishlist={wishlist}
                  onToggleWishlist={onToggleWishlist}
                  onAddToCart={onAddToCart}
                />
              ))
            ) : (
              <p className="text-brand-burgundy/60 text-xs font-mono col-span-full py-8 text-center rounded-none">// SYSTEM LOADING TRENDS...</p>
            )}
          </div>
        </div>
      </section>

      {/* 5. BRAND STORY */}
      <section className="py-24 border-t border-b border-brand-burgundy/10 bg-brand-bg rounded-none">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center rounded-none">
          
          {/* Left lookbook photo */}
          <div className="lg:col-span-6 relative aspect-square md:aspect-[4/3] border border-brand-burgundy/10 p-2 bg-brand-beige rounded-none">
            <img
              src="https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?q=80&w=800&auto=format&fit=crop"
              alt=" Bohemain unisex style models"
              className="w-full h-full object-cover rounded-none brightness-[0.98]"
            />
            <div className="absolute bottom-6 right-6 bg-brand-bg border border-brand-burgundy/15 p-5 max-w-xs font-sans text-left rounded-none shadow-sm">
              <span className="text-[10px] text-brand-burgundy font-bold tracking-widest block mb-1">SPECIFICATION</span>
              <p className="text-[11px] text-brand-charcoal/80 leading-relaxed font-light">
                Relaxed heavyweight cotton threads combined with hand-constructed hemp details, optimized for soft unisex textures.
              </p>
            </div>
          </div>

          {/* Right Brand Story details */}
          <div className="lg:col-span-6 flex flex-col gap-6 text-left rounded-none">
            <span className="text-[10px] font-sans text-brand-burgundy tracking-[0.25em] uppercase font-semibold border-b border-brand-burgundy/20 pb-1 w-max rounded-none">// THE BRAND OVERVIEW</span>
            <h2 className="text-4xl md:text-5xl leading-none text-brand-burgundy font-serif rounded-none">Artistic Unisex Comfort, Overhauled.</h2>
            <p className="text-brand-charcoal/90 font-sans text-xs md:text-sm font-light leading-relaxed rounded-none">
              Divaa represents an elegant rebellion against generic fast fashion. We combine bohemian/hippie shapes with the bold precision of modern streetwear layout configurations. Our silhouettes feature oversized patterns tailored to hang beautifully on all human forms.
            </p>
            
            {/* Feature highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mt-4 font-sans rounded-none">
              <div className="border border-brand-burgundy/10 p-5 bg-brand-bg/50 flex flex-col gap-2 rounded-none">
                <Clock className="w-5 h-5 text-brand-burgundy" />
                <h4 className="text-xs text-brand-charcoal font-bold">LIMITED CAPSULES</h4>
                <p className="text-[10px] text-brand-charcoal/60 font-light leading-relaxed">Only 100 garments created per lookbook series.</p>
              </div>
              <div className="border border-brand-burgundy/10 p-5 bg-brand-bg/50 flex flex-col gap-2 rounded-none">
                <Shield className="w-5 h-5 text-brand-burgundy" />
                <h4 className="text-xs text-brand-charcoal font-bold">ORGANIC LINENS</h4>
                <p className="text-[10px] text-brand-charcoal/60 font-light leading-relaxed">Pure ethically harvested bohemian cotton strands.</p>
              </div>
              <div className="border border-brand-burgundy/10 p-5 bg-brand-bg/50 flex flex-col gap-2 rounded-none">
                <Award className="w-5 h-5 text-brand-burgundy" />
                <h4 className="text-xs text-brand-charcoal font-bold">UNISEX SPEC</h4>
                <p className="text-[10px] text-brand-charcoal/60 font-light leading-relaxed">Boho draping systems made for all expressions.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. INSTAGRAM/PINTEREST BENTO GALLERY */}
      <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto rounded-none">
        <div className="text-center mb-16 rounded-none">
          <span className="text-[10px] font-sans text-brand-burgundy tracking-[0.25em] uppercase font-semibold border-b border-brand-burgundy/20 pb-1 rounded-none">// DIGITAL PORTFOLIO FEED</span>
          <h2 className="text-4xl md:text-5xl mt-4 font-serif text-brand-burgundy rounded-none">EDITORIAL LOOKBOOKS</h2>
          <p className="text-brand-charcoal/70 text-xs font-sans mt-2 rounded-none">Tag @DIVAA on Pinterest or Instagram for lookup specs.</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 rounded-none">
          {gallery.map((imgUrl, keyIdx) => (
            <div key={keyIdx} className="relative aspect-[3/4] overflow-hidden group border border-brand-burgundy/10 p-1.5 bg-brand-bg rounded-none">
              <img src={imgUrl} alt={`lookbook item ${keyIdx}`} className="w-full h-full object-cover rounded-none brightness-[0.97] transition-all duration-500 group-hover:scale-103" />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;
