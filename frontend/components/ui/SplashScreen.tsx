"use client";

import { useEffect, useState } from "react";
import { Leaf } from "lucide-react";

export default function SplashScreen({ siteName = "شبوك وسواتر وهناجر ومظلات" }: { siteName?: string }) {
  const [visible, setVisible] = useState(false);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || sessionStorage.getItem("splash_seen")) {
      return;
    }

    setVisible(true);
    sessionStorage.setItem("splash_seen", "1");

    const fadeTimer = setTimeout(() => setFading(true), 650);
    const hideTimer = setTimeout(() => setVisible(false), 1050);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#091c15] text-white transition-opacity duration-400 ${
        fading ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
      dir="rtl"
    >
      <div className="flex flex-col items-center gap-4 animate-fade-up">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#d4af37]/40 bg-[#0f2c22] text-[#e5b842] shadow-[0_0_40px_rgba(212,175,55,0.25)]">
          <Leaf size={32} />
        </div>
        <div className="text-center">
          <p className="text-xl sm:text-2xl font-black tracking-wide text-white">{siteName}</p>
          <p className="mt-1 text-xs font-bold text-[#d4af37]">جودة هندسية وإتقان يدوم</p>
        </div>
      </div>
    </div>
  );
}
