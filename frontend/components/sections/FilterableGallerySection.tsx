"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Expand, Images, X } from "lucide-react";

export type FilterKey = "all" | "shabouk" | "sawater" | "hanager" | "mazallat";

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<FilterKey, "all">;
  categoryLabel: string;
  imageUrl: string;
}

const DEFAULT_GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "g-shabouk-1",
    title: "شبوك مزارع وأراضي مجلفنة",
    category: "shabouk",
    categoryLabel: "الشبوك",
    imageUrl: "/images/shabouk.jpg",
  },
  {
    id: "g-sawater-1",
    title: "سواتر خصوصية للمنازل والاستراحات",
    category: "sawater",
    categoryLabel: "السواتر",
    imageUrl: "/images/sawater.jpg",
  },
  {
    id: "g-hanager-1",
    title: "هناجر ومستودعات تجارية وصناعية",
    category: "hanager",
    categoryLabel: "الهناجر",
    imageUrl: "/images/hanager.jpg",
  },
  {
    id: "g-mazallat-1",
    title: "مظلات سيارات حديثة ومقاومة للحرارة",
    category: "mazallat",
    categoryLabel: "المظلات",
    imageUrl: "/images/mazallat.jpg",
  },
];

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: "all", label: "الكل" },
  { key: "shabouk", label: "الشبوك" },
  { key: "sawater", label: "السواتر" },
  { key: "hanager", label: "الهناجر" },
  { key: "mazallat", label: "المظلات" },
];

export default function FilterableGallerySection({
  items,
}: {
  items?: GalleryItem[];
}) {
  const [activeFilter, setActiveFilter] = useState<FilterKey>("all");
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);
  const galleryItems = items && items.length > 0 ? items : DEFAULT_GALLERY_ITEMS;

  const filteredItems =
    activeFilter === "all"
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeFilter);

  return (
    <section id="gallery-preview" className="py-10 sm:py-24 bg-[#faf8f2]" dir="rtl">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between mb-6 sm:mb-10">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-[#f5f2e9] border border-[#d4af37]/30 px-4 py-1.5 text-xs font-black text-[#0f2c22]">
              <Images size={14} className="text-[#d4af37]" />
              معرض الأعمال
            </span>
            <h2 className="mt-4 text-3xl font-black text-[#0d231b] sm:text-4xl">
              نماذج من أعمالنا المنفذة
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#495c53]">
              تصفح صور الأعمال حسب القسم للاطلاع على جودة التنفيذ والتصاميم.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {FILTERS.map((filter) => {
              const isActive = activeFilter === filter.key;
              return (
                <button
                  key={filter.key}
                  type="button"
                  onClick={() => setActiveFilter(filter.key)}
                  className={`rounded-full px-4 py-2 text-xs sm:text-sm font-bold transition-all ${
                    isActive
                      ? "bg-[#0f2c22] text-[#e5b842] shadow-md"
                      : "bg-[#f5f2e9] text-[#495c53] hover:bg-[#e8e2d0] hover:text-[#0d231b]"
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="columns-2 gap-3 space-y-3 sm:gap-5 sm:space-y-5 lg:columns-3">
          {filteredItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedItem(item)}
              className={`group relative block w-full break-inside-avoid overflow-hidden rounded-2xl border border-[#0f2c22]/10 bg-[#0f2c22] text-right shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
                idx % 3 === 0 ? "aspect-[4/5]" : idx % 2 === 0 ? "aspect-[4/3]" : "aspect-square"
              }`}
            >
              <Image
                src={item.imageUrl}
                alt={item.title}
                fill
                unoptimized
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#091c15]/90 via-[#091c15]/20 to-transparent opacity-90" />
              <span className="absolute top-3 left-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white opacity-0 backdrop-blur-md transition-opacity duration-300 group-hover:opacity-100">
                <Expand size={16} />
              </span>
              <div className="absolute bottom-3.5 right-4 left-4">
                <span className="inline-block rounded-full bg-[#d4af37] px-2.5 py-0.5 text-[10px] font-black text-[#0d231b] mb-1.5">
                  {item.categoryLabel}
                </span>
                <h3 className="text-sm font-bold text-white line-clamp-1">
                  {item.title}
                </h3>
              </div>
            </button>
          ))}
        </div>

        {selectedItem && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={selectedItem.title}
            onClick={() => setSelectedItem(null)}
            className="fixed inset-0 z-[1000] flex items-center justify-center bg-[#091c15]/90 p-4 backdrop-blur-md"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl overflow-hidden rounded-3xl border border-[#d4af37]/30 bg-[#0f2c22] shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                aria-label="إغلاق الصورة"
                className="absolute top-4 left-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-md transition hover:bg-[#d4af37] hover:text-[#0d231b]"
              >
                <X size={20} />
              </button>
              <div className="relative aspect-[16/10] w-full bg-black">
                <Image
                  src={selectedItem.imageUrl}
                  alt={selectedItem.title}
                  fill
                  unoptimized
                  sizes="100vw"
                  className="object-contain"
                />
              </div>
              <div className="flex items-center justify-between gap-4 px-6 py-4 text-white">
                <div>
                  <span className="text-xs font-bold text-[#e5b842]">{selectedItem.categoryLabel}</span>
                  <h3 className="text-base sm:text-lg font-black">{selectedItem.title}</h3>
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="mt-6 sm:mt-10 text-center">
          <Link
            href="/gallery"
            className="btn-secondary px-7 py-3 text-sm"
          >
            <span>عرض المعرض الكامل</span>
            <ArrowLeft size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
