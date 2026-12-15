"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  Award,
  ChevronLeft,
  ChevronRight,
  Clock,
  Expand,
  Headphones,
  HeartHandshake,
  X,
} from "lucide-react";
import type { GalleryItem } from "./FilterableGallerySection";

type WorkTab = "shabouk" | "sawater" | "hanager" | "mazallat";

const TABS: { key: WorkTab; label: string }[] = [
  { key: "shabouk", label: "الشبوك" },
  { key: "sawater", label: "السواتر" },
  { key: "hanager", label: "الهناجر" },
  { key: "mazallat", label: "المظلات" },
];

const BOTTOM_FEATURES = [
  { label: "جودة مضمونة", Icon: Award },
  { label: "الالتزام بالمواعيد", Icon: Clock },
  { label: "دعم فني مستمر", Icon: Headphones },
  { label: "رضا العملاء", Icon: HeartHandshake },
];

export default function ProudWorksSection({ items = [] }: { items?: GalleryItem[] }) {
  const [activeTab, setActiveTab] = useState<WorkTab>("shabouk");
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const tabItems = items.filter((item) => item.category === activeTab);

  const handleTabChange = (tab: WorkTab) => {
    setActiveTab(tab);
    setActiveIndex(0);
  };

  const handlePrev = () => {
    if (tabItems.length === 0) return;
    setActiveIndex((prev) => (prev === 0 ? tabItems.length - 1 : prev - 1));
  };

  const handleNext = () => {
    if (tabItems.length === 0) return;
    setActiveIndex((prev) => (prev === tabItems.length - 1 ? 0 : prev + 1));
  };

  const openLightbox = (idx: number) => setLightboxIndex(idx);
  const closeLightbox = () => setLightboxIndex(null);

  const prevLightbox = () => {
    if (lightboxIndex === null || tabItems.length === 0) return;
    setLightboxIndex(lightboxIndex === 0 ? tabItems.length - 1 : lightboxIndex - 1);
  };

  const nextLightbox = () => {
    if (lightboxIndex === null || tabItems.length === 0) return;
    setLightboxIndex(lightboxIndex === tabItems.length - 1 ? 0 : lightboxIndex + 1);
  };

  return (
    <section
      id="proud-works"
      className="relative py-12 sm:py-24 bg-gradient-to-b from-[#081812] via-[#0c241b] to-[#081812] text-[#faf8f2] border-y border-[#d4af37]/25"
      dir="rtl"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-12">
        {/* العنوان الرئيسي */}
        <div className="mx-auto max-w-2xl text-center mb-8 sm:mb-12">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/40 bg-[#113327] px-4 py-1.5 text-xs font-black text-[#e5b842]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#d4af37]" />
            معرض المشاريع
          </span>
          <h2 className="mt-4 text-3xl font-black text-white sm:text-4xl lg:text-5xl">
            نفخر <span className="text-[#e5b842]">بأعمالنا</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#d1d5db]">
            مشاريع حقيقية تنطق بالجودة والاحترافية
          </p>
        </div>

        {/* التبويبات الأربعة التفاعلية */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-8 sm:mb-10">
          {TABS.map((tab) => {
            const isActive = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => handleTabChange(tab.key)}
                className={`rounded-full px-5 py-2.5 text-xs sm:text-sm font-black transition-all duration-300 ${
                  isActive
                    ? "bg-gradient-to-r from-[#d4af37] to-[#e5b842] text-[#081812] shadow-[0_6px_20px_rgba(212,175,55,0.35)]"
                    : "border border-[#d4af37]/25 bg-[#113327]/80 text-[#faf8f2] hover:border-[#d4af37]/60 hover:text-[#e5b842]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* عرض المشاريع */}
        {tabItems.length > 0 ? (
          <div>
            <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3">
              {tabItems.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => openLightbox(idx)}
                  className={`group relative overflow-hidden rounded-2xl border bg-[#113327] aspect-[4/3] text-right transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl ${
                    idx === activeIndex
                      ? "border-[#d4af37]/70 ring-1 ring-[#d4af37]/40"
                      : "border-[#d4af37]/20"
                  }`}
                >
                  <Image
                    src={item.imageUrl}
                    alt={item.title}
                    fill
                    unoptimized
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#081812]/90 via-[#081812]/25 to-transparent" />
                  <span className="absolute top-3 left-3 flex h-8 w-8 items-center justify-center rounded-full bg-black/40 text-white opacity-0 backdrop-blur-md transition-opacity group-hover:opacity-100">
                    <Expand size={14} />
                  </span>
                  <div className="absolute bottom-3 right-3.5 left-3.5">
                    <h3 className="text-xs sm:text-sm font-bold text-white line-clamp-1">
                      {item.title}
                    </h3>
                  </div>
                </button>
              ))}
            </div>

            {/* أسهم التنقل ونقاط التوضيح */}
            {tabItems.length > 1 && (
              <div className="mt-6 flex items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="العمل السابق"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#d4af37]/35 bg-[#113327] text-[#e5b842] transition hover:bg-[#d4af37] hover:text-[#081812]"
                >
                  <ChevronRight size={18} />
                </button>

                <div className="flex items-center gap-1.5">
                  {tabItems.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`الانتقال إلى العمل ${idx + 1}`}
                      className={`h-2 rounded-full transition-all ${
                        idx === activeIndex
                          ? "w-6 bg-[#d4af37]"
                          : "w-2 bg-[#d4af37]/30 hover:bg-[#d4af37]/60"
                      }`}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="العمل التالي"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#d4af37]/35 bg-[#113327] text-[#e5b842] transition hover:bg-[#d4af37] hover:text-[#081812]"
                >
                  <ChevronLeft size={18} />
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="rounded-2xl border border-[#d4af37]/20 bg-[#113327]/50 py-12 px-6 text-center">
            <p className="text-sm sm:text-base font-bold text-[#d1d5db]">
              سيتم عرض مشاريع هذا القسم فور إضافتها من لوحة التحكم.
            </p>
          </div>
        )}

        {/* زر مشاهدة جميع الأعمال */}
        <div className="mt-8 text-center">
          <Link href="/gallery" className="btn-primary px-7 py-3 text-sm">
            <span>مشاهدة جميع الأعمال</span>
            <ArrowLeft size={16} />
          </Link>
        </div>

        {/* شريط المميزات السفلي */}
        <div className="mt-10 sm:mt-14 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 border-t border-[#d4af37]/20 pt-8">
          {BOTTOM_FEATURES.map((feat) => {
            const Icon = feat.Icon;
            return (
              <div
                key={feat.label}
                className="flex items-center justify-center gap-2.5 rounded-2xl border border-[#d4af37]/20 bg-[#113327]/70 px-3 py-3.5 text-center"
              >
                <Icon size={18} className="text-[#e5b842] shrink-0" />
                <span className="text-xs sm:text-sm font-bold text-white">
                  {feat.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* نافذة عرض الصورة بالحجم الكامل مع التنقل */}
      {lightboxIndex !== null && tabItems[lightboxIndex] && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={closeLightbox}
          className="fixed inset-0 z-[1000] flex items-center justify-center bg-[#081812]/95 p-4 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl overflow-hidden rounded-3xl border border-[#d4af37]/35 bg-[#113327] shadow-2xl"
          >
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="إغلاق"
              className="absolute top-4 left-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-black/50 text-white transition hover:bg-[#d4af37] hover:text-[#081812]"
            >
              <X size={20} />
            </button>

            <div className="relative aspect-[16/10] w-full bg-black">
              <Image
                src={tabItems[lightboxIndex].imageUrl}
                alt={tabItems[lightboxIndex].title}
                fill
                unoptimized
                sizes="100vw"
                className="object-contain"
              />
              {tabItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={prevLightbox}
                    aria-label="السابق"
                    className="absolute right-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-black/55 text-white transition hover:bg-[#d4af37] hover:text-[#081812]"
                  >
                    <ChevronRight size={22} />
                  </button>
                  <button
                    type="button"
                    onClick={nextLightbox}
                    aria-label="التالي"
                    className="absolute left-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-black/55 text-white transition hover:bg-[#d4af37] hover:text-[#081812]"
                  >
                    <ChevronLeft size={22} />
                  </button>
                </>
              )}
            </div>

            <div className="flex items-center justify-between px-6 py-4 text-white">
              <h3 className="text-sm sm:text-base font-black">
                {tabItems[lightboxIndex].title}
              </h3>
              <span className="text-xs font-bold text-[#e5b842]">
                {lightboxIndex + 1} / {tabItems.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
