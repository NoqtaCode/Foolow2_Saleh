'use client';

import { useEffect, useState } from "react";
import { ArrowUp, MessageCircle, PhoneCall } from "lucide-react";

export default function FloatingActions({ phone, whatsapp }: { phone?: string; whatsapp?: string }) {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 360);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const cleanPhone = phone?.replace(/[^\d+]/g, "") || "0502237446";
  const rawWhatsapp = (whatsapp || cleanPhone || "0502237446").replace(/\D/g, "");
  const waNumber = rawWhatsapp.startsWith("05")
    ? `966${rawWhatsapp.slice(1)}`
    : rawWhatsapp.startsWith("5")
    ? `966${rawWhatsapp}`
    : rawWhatsapp;

  const whatsappHref = `https://wa.me/${waNumber}?text=${encodeURIComponent("السلام عليكم ورحمة الله، أود الاستفسار عن خدماتكم (شبوك، سواتر، هناجر، مظلات)")}`;
  const phoneHref = `tel:${cleanPhone}`;

  return (
    <aside aria-label="أزرار التواصل السريع" className="fixed bottom-4 left-4 sm:bottom-6 sm:left-6 z-[999] flex flex-col gap-2.5 sm:gap-3.5 items-center">
      {showTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="العودة إلى أعلى الصفحة"
          className="group relative flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-full bg-white/95 text-[#0d231b] shadow-[0_8px_20px_rgba(13,35,27,0.2)] border border-[#0f2c22]/15 backdrop-blur-md transition-all duration-300 hover:scale-110 hover:bg-[#d4af37] active:scale-95"
        >
          <ArrowUp size={18} className="sm:w-5 sm:h-5" />
          <span className="pointer-events-none absolute left-full ml-3 hidden whitespace-nowrap rounded-xl bg-slate-900/90 px-3 py-1.5 text-xs font-bold text-white shadow-md backdrop-blur-md transition-opacity group-hover:block">
            العودة للأعلى
          </span>
        </button>
      )}
      
      {/* زر الاتصال الهاتفي */}
      <a 
        href={phoneHref}
        aria-label="اتصال هاتفي مباشر"
        className="group relative flex h-11 w-11 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-gradient-to-br from-[#0d231b] to-[#1b4332] text-[#e5b842] shadow-[0_10px_25px_rgba(13,35,27,0.4)] border border-[#e5b842]/40 transition-all duration-300 hover:scale-110 hover:shadow-[0_15px_30px_rgba(229,184,66,0.35)] active:scale-95"
      >
        <PhoneCall size={20} className="sm:w-6 sm:h-6 transition-transform group-hover:rotate-12" />
        
        {/* تلميح اسم الزر */}
        <span className="pointer-events-none absolute left-full ml-3 hidden whitespace-nowrap rounded-xl bg-slate-900/90 px-3 py-1.5 text-xs font-bold text-white shadow-md backdrop-blur-md transition-opacity group-hover:block">
          اتصال مباشر
        </span>
      </a>

      {/* زر الواتساب مع تأثير النبض */}
      <a 
        href={whatsappHref}
        target="_blank"
        rel="noreferrer"
        aria-label="محادثة واتساب سريعة"
        className="group relative flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_25px_rgba(37,211,102,0.45)] border border-white/30 transition-all duration-300 hover:scale-110 hover:shadow-[0_15px_35px_rgba(37,211,102,0.6)] active:scale-95"
      >
        {/* نبض خلفي لجذب الانتباه */}
        <span className="absolute inset-0 rounded-full bg-[#25D366] opacity-75 animate-ping pointer-events-none -z-10" />

        <MessageCircle size={24} className="sm:w-7 sm:h-7 transition-transform group-hover:scale-110" />
        
        {/* تلميح اسم الزر */}
        <span className="pointer-events-none absolute left-full ml-3 hidden whitespace-nowrap rounded-xl bg-slate-900/90 px-3 py-1.5 text-xs font-bold text-white shadow-md backdrop-blur-md transition-opacity group-hover:block">
          محادثة واتساب
        </span>
      </a>

    </aside>
  );
}
