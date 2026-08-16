"use client";

import { MessageSquare } from "lucide-react";

export default function FloatingWhatsApp() {
  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "+918141444155"; // Default backup or config number
  const rawMessage = "Hello HHMATRICS, I want to discuss my project.";
  const encodedMessage = encodeURIComponent(rawMessage);
  
  // Format the number to only digits for the wa.me link
  const cleanNumber = whatsappNumber.replace(/[^\d+]/g, "").replace(/^\+/, "");
  const whatsappUrl = `https://wa.me/${cleanNumber}?text=${encodedMessage}`;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center group">
      {/* Tooltip Hover Label */}
      <div className="mr-3 px-3.5 py-2 rounded-xl bg-brand-surface/90 backdrop-blur-md border border-brand-border shadow-sm text-white text-xs font-semibold select-none opacity-0 translate-x-4 pointer-events-none group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
        Let&apos;s talk about your project!
      </div>

      {/* Ripple Animation Rings */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="relative w-14 h-14 rounded-full flex items-center justify-center bg-gradient-to-tr from-emerald-500 to-teal-400 text-white shadow-[0_8px_30px_rgb(16,185,129,0.35)] hover:shadow-[0_8px_30px_rgb(16,185,129,0.55)] transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer"
        aria-label="Contact HHMATRICS on WhatsApp"
      >
        {/* Pulsing rings */}
        <span className="absolute inset-0 rounded-full bg-brand-pink/30 animate-ping -z-10 scale-150 opacity-75" />
        <span className="absolute inset-0 rounded-full bg-brand-pink/20 animate-ping -z-10 scale-110 opacity-50" />
        
        {/* Futuristic Icon */}
        <MessageSquare className="w-6 h-6 fill-white stroke-none group-hover:rotate-12 transition-transform duration-300" />
      </a>
    </div>
  );
}
