import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Trash2, ShoppingBag, ShieldCheck, CreditCard, ArrowRight } from "lucide-react";

function Cart({ cart, onUpdateQuantity, onRemoveFromCart, onClearCart, user }) {
  const [shippingAddress, setShippingAddress] = useState("");
  const [name, setName] = useState(user ? user.name : "");
  const [email, setEmail] = useState(user ? user.email : "");
  const [orderSuccess, setOrderSuccess] = useState(null);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const shipping = subtotal > 150 || subtotal === 0 ? 0 : 15;
  const total = subtotal + shipping;

  const handleCheckout = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    setOrderSuccess(null);

    if (cart.length === 0) {
      setErrorMsg("Your cart console is empty.");
      return;
    }
    if (!name.trim() || !email.trim() || !shippingAddress.trim()) {
      setErrorMsg("Please populate the name, email, and shipping terminals.");
      return;
    }

    try {
      setLoading(true);
      
      const payload = {
        name,
        email,
        products: cart.map((item) => ({
          product: item._id,
          quantity: item.quantity,
          size: item.selectedSize
        })),
        totalAmount: total,
        shippingAddress,
        userId: user ? user.id : null
      };

      const response = await fetch("http://localhost:5000/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.error || "Order transmission failed.");
      }

      setOrderSuccess(data);
      onClearCart();
    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (orderSuccess) {
    return (
      <div className="pt-32 px-6 pb-24 text-center max-w-xl mx-auto flex flex-col items-center justify-center gap-6 bg-brand-bg rounded-none">
        <span className="text-brand-burgundy font-sans text-xs tracking-widest bg-brand-beige px-4 py-1.5 uppercase font-bold rounded-none border border-brand-burgundy/15">
          // ORDER DEPLOYED
        </span>
        <h2 className="text-4xl font-serif text-brand-burgundy rounded-none">ORDER SECURELY LOGGED</h2>
        <div className="border border-brand-burgundy/15 p-6 font-sans text-xs text-left w-full flex flex-col gap-3 bg-brand-beige rounded-none shadow-sm">
          <p className="text-brand-burgundy text-xs font-bold border-b border-brand-burgundy/10 pb-2.5 uppercase tracking-widest rounded-none">
            // INVOICE RECEIPT LEDGER
          </p>
          <p><span className="text-brand-charcoal/50 font-semibold">ORDER SPEC:</span> {orderSuccess._id}</p>
          <p><span className="text-brand-charcoal/50 font-semibold">DISPATCH TARGET:</span> {orderSuccess.shippingAddress.toUpperCase()}</p>
          <p><span className="text-brand-charcoal/50 font-semibold">CAPSULE TOTAL:</span> ${orderSuccess.totalAmount}.00</p>
          <p className="text-brand-burgundy font-semibold mt-2 uppercase border-t border-brand-burgundy/10 pt-2.5 rounded-none animate-pulse">
            // STATUS: PENDING DISPATCH
          </p>
        </div>
        <p className="text-brand-charcoal/60 text-xs rounded-none">A confirmation receipt has been transmitted to {orderSuccess.email.toUpperCase()}.</p>
        <Link to="/shop" className="font-sans text-[10px] uppercase tracking-[0.2em] btn-siah-dark px-6 py-4 rounded-none font-semibold">
          Continue Browsing
        </Link>
      </div>
    );
  }

  return (
    <div className="w-full pt-28 px-6 md:px-12 pb-24 max-w-7xl mx-auto text-left bg-brand-bg rounded-none">
      <div className="border-b border-brand-burgundy/15 pb-6 mb-10 rounded-none">
        <span className="text-[10px] font-sans text-brand-burgundy tracking-widest bg-brand-beige px-3 py-1.5 uppercase w-max block font-semibold rounded-none">// PRIVATE CART TERMINAL</span>
        <h1 className="text-4xl md:text-5xl mt-4 font-serif text-brand-burgundy rounded-none">YOUR SHOPPING BAG</h1>
      </div>

      {cart.length === 0 ? (
        <div className="border border-brand-burgundy/10 bg-brand-beige/25 p-16 text-center flex flex-col items-center justify-center gap-5 rounded-none">
          <ShoppingBag className="w-12 h-12 text-brand-burgundy" />
          <span className="text-brand-burgundy font-sans text-xs tracking-widest font-bold rounded-none">// BAG_IS_EMPTY</span>
          <p className="text-brand-charcoal/60 text-xs uppercase tracking-wider font-light rounded-none">No items have been assigned to your active catalog.</p>
          <Link to="/shop" className="font-sans text-[10px] uppercase tracking-widest btn-siah-dark px-6 py-3.5 rounded-none font-semibold">
            Browse Streetwear
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 rounded-none">
          {/* Cart Items List */}
          <div className="lg:col-span-2 flex flex-col gap-5 rounded-none">
            {cart.map((item, idx) => (
              <div
                key={`${item._id}-${item.selectedSize}-${idx}`}
                className="border border-brand-burgundy/10 p-5 bg-brand-bg flex items-center gap-4 md:gap-6 hover:border-brand-burgundy/25 transition-all duration-300 rounded-none"
              >
                {/* Thumb */}
                <div className="w-20 h-24 md:w-24 md:h-28 rounded-none overflow-hidden aspect-[4/5] bg-brand-beige flex-shrink-0">
                  <img
                    src={item.images[0]}
                    alt={item.name}
                    className="w-full h-full object-cover rounded-none"
                  />
                </div>

                {/* Info details */}
                <div className="flex-grow flex flex-col gap-1 text-left min-w-0 rounded-none">
                  <h3 className="font-serif text-xl md:text-2xl tracking-wide truncate text-brand-charcoal rounded-none">
                    {item.name}
                  </h3>
                  <div className="flex flex-wrap items-center gap-3 font-sans text-[10px] text-brand-charcoal/60 rounded-none">
                    <span>SIZE: <strong className="text-brand-burgundy bg-brand-beige px-2 py-0.5 rounded-none font-bold">{item.selectedSize}</strong></span>
                    <span>|</span>
                    <span>UNIT PRICE: <strong className="text-brand-charcoal font-semibold">${item.price}.00</strong></span>
                  </div>
                  
                  {/* Quantity adjustments */}
                  <div className="flex items-center gap-2 mt-2 rounded-none">
                    <button
                      onClick={() => onUpdateQuantity(item._id, item.selectedSize, item.quantity - 1)}
                      className="w-7 h-7 border border-brand-burgundy/20 bg-brand-bg rounded-none flex items-center justify-center text-xs hover:border-brand-burgundy transition-all"
                    >
                      -
                    </button>
                    <span className="w-8 text-center font-sans text-xs text-brand-charcoal font-semibold rounded-none">{item.quantity}</span>
                    <button
                      onClick={() => onUpdateQuantity(item._id, item.selectedSize, item.quantity + 1)}
                      className="w-7 h-7 border border-brand-burgundy/20 bg-brand-bg rounded-none flex items-center justify-center text-xs hover:border-brand-burgundy transition-all"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* Subtotal & trash */}
                <div className="flex flex-col items-end gap-4 font-sans justify-between self-stretch flex-shrink-0 rounded-none">
                  <span className="text-brand-burgundy text-sm md:text-base font-semibold rounded-none">
                    ${item.price * item.quantity}.00
                  </span>
                  <button
                    onClick={() => onRemoveFromCart(item._id, item.selectedSize)}
                    className="text-brand-charcoal/40 hover:text-brand-burgundy hover:scale-105 transition-all rounded-none"
                    title="Remove item"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}

            {/* Clear console btn */}
            <button
              onClick={onClearCart}
              className="font-sans text-[9px] text-brand-burgundy hover:opacity-75 self-start border border-brand-burgundy/20 bg-brand-bg px-4 py-2 rounded-none transition-all uppercase font-semibold"
            >
              CLEAR_CART_BAG
            </button>
          </div>

          {/* Checkout / Summary Panel */}
          <div className="lg:col-span-1 flex flex-col gap-6 rounded-none">
            <div className="border border-brand-burgundy/10 p-6 bg-brand-beige/50 flex flex-col gap-5 rounded-none">
              <span className="font-serif tracking-widest text-lg text-brand-burgundy border-b border-brand-burgundy/15 pb-3 block rounded-none">
                RECEIPT SUMMARY
              </span>

              {/* Subtotal details */}
              <div className="flex flex-col gap-3 font-sans text-xs text-brand-charcoal/70 border-b border-brand-burgundy/15 pb-4 rounded-none">
                <div className="flex justify-between rounded-none">
                  <span>CAPSULE SUB-TOTAL</span>
                  <span className="text-brand-charcoal font-semibold">${subtotal}.00</span>
                </div>
                <div className="flex justify-between rounded-none">
                  <span>METRIC COURIER SHIPPING</span>
                  <span className="text-brand-charcoal font-semibold">{shipping === 0 ? "FREE" : `$${shipping}.00`}</span>
                </div>
                {shipping > 0 && (
                  <p className="text-[9px] text-brand-burgundy leading-relaxed font-semibold uppercase rounded-none">
                    // FREE METRO SHIPPING ON DROPS OVER $150
                  </p>
                )}
              </div>

              {/* Total price */}
              <div className="flex justify-between font-sans text-sm font-semibold border-b border-brand-burgundy/15 pb-4 rounded-none">
                <span className="text-brand-charcoal/60">ESTIMATED TOTAL</span>
                <span className="text-brand-burgundy text-base font-bold">${total}.00</span>
              </div>

              {/* Checkout Form */}
              <form onSubmit={handleCheckout} className="flex flex-col gap-4 pt-2 rounded-none">
                <span className="font-sans text-[9px] text-brand-burgundy/60 tracking-widest uppercase font-semibold rounded-none">// SECURE SHIPPING DETAILS</span>
                
                {/* Name */}
                <div className="flex flex-col gap-1.5 rounded-none">
                  <input
                    type="text"
                    placeholder="ENTER FULL NAME"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="bg-brand-bg border border-brand-burgundy/25 rounded-none w-full py-2.5 pl-4 text-xs text-brand-charcoal focus:outline-none focus:border-brand-burgundy font-sans placeholder:text-brand-burgundy/30 transition-all"
                    required
                  />
                </div>

                {/* Email */}
                <div className="flex flex-col gap-1.5 rounded-none">
                  <input
                    type="email"
                    placeholder="ENTER EMAIL ADDRESS"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="bg-brand-bg border border-brand-burgundy/25 rounded-none w-full py-2.5 pl-4 text-xs text-brand-charcoal focus:outline-none focus:border-brand-burgundy font-sans placeholder:text-brand-burgundy/30 transition-all"
                    required
                  />
                </div>

                {/* Shipping address */}
                <div className="flex flex-col gap-1.5 rounded-none">
                  <textarea
                    placeholder="ENTER SHIPPING PHYSICAL ADDR"
                    rows="3"
                    value={shippingAddress}
                    onChange={(e) => setShippingAddress(e.target.value)}
                    className="bg-brand-bg border border-brand-burgundy/25 rounded-none w-full py-2.5 pl-4 pr-3 text-xs text-brand-charcoal focus:outline-none focus:border-brand-burgundy font-sans placeholder:text-brand-burgundy/30 resize-none transition-all"
                    required
                  />
                </div>

                {errorMsg && (
                  <div className="border border-red-500/50 bg-red-500/10 text-red-600 p-3 text-[10px] font-mono rounded-none">
                    {errorMsg}
                  </div>
                )}

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="flex items-center justify-center gap-2 font-sans text-xs uppercase tracking-widest bg-brand-burgundy text-brand-bg hover:opacity-90 py-3.5 px-6 rounded-none disabled:opacity-50 transition-all duration-300 font-semibold"
                >
                  {loading ? (
                    "PROMPTING..."
                  ) : (
                    <>
                      TRANSMIT CHECKOUT
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>

              {/* Guarantees tags */}
              <div className="flex flex-col gap-2 pt-2 text-[9px] font-sans text-brand-burgundy/50 rounded-none text-left">
                <span className="flex items-center gap-1.5 rounded-none">
                  <ShieldCheck className="w-3.5 h-3.5 text-brand-burgundy" />
                  SECURED SSL ARCHIVE TRANSMISSION
                </span>
                <span className="flex items-center gap-1.5 rounded-none">
                  <CreditCard className="w-3.5 h-3.5 text-brand-burgundy" />
                  AUTHENTICATED DIVAA LEDGER PROTOCOL
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Cart;
