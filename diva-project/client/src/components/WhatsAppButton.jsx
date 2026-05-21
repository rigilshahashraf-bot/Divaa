import React from "react";
import { MessageSquare } from "lucide-react";

function WhatsAppButton({ product, selectedSize, className }) {
  const handleWhatsAppClick = () => {
    const phoneNumber = "1234567890"; // Mock/Dummy company phone number
    const message = `Hello DIVAA, I would like to place an order for the following unisex hippie/streetwear piece:\n\n` + 
                    `- Product: ${product.name}\n` +
                    `- Category: ${product.category}\n` +
                    `- Selected Size: ${selectedSize || "M"}\n` +
                    `- Price: $${product.price}.00\n\n` +
                    `Please let me know the payment details and delivery timeline. Thank you!`;
                    
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
    window.open(whatsappUrl, "_blank");
  };

  return (
    <button
      onClick={handleWhatsAppClick}
      className={`flex items-center justify-center gap-2.5 font-sans text-[10px] uppercase tracking-[0.2em] border border-brand-burgundy text-brand-burgundy hover:bg-brand-burgundy hover:text-brand-bg py-3.5 px-6 rounded-none transition-all duration-300 font-semibold ${className}`}
    >
      <MessageSquare className="w-4 h-4" />
      Order via WhatsApp
    </button>
  );
}

export default WhatsAppButton;
