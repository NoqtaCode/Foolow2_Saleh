import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Fence, Shield, Warehouse, Umbrella } from "lucide-react";
import type { SiteSettings } from "../../types";

export interface CategoryItem {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  imageAlt: string;
  features: string[];
  href: string;
  Icon: typeof Fence;
}

export const MAIN_CATEGORIES: CategoryItem[] = [
  {
    id: "shabouk",
    slug: "fences",
    title: "الشبوك",
    subtitle: "حماية وتحديد احترافي للمساحات",
    description:
      "تنفيذ كافة أنواع الشبوك الزراعية والأمنية بأعلى مواصفات المتانة، مع أعمدة مجلفنة وقواعد خرسانية مقاومة للعوامل الجوية.",
    image: "/images/shabouk.jpg",
    imageAlt: "شبوك مزارع وأراضي بتصميم متين",
    features: [
      "شبوك المزارع والأراضي",
      "شبوك الحماية والتسوير",
      "أنواع وتصاميم الشبوك",
      "معرض صور للأعمال",
    ],
    href: "/projects/fences",
    Icon: Fence,
  },
  {
    id: "sawater",
    slug: "sawater",
    title: "السواتر",
    subtitle: "خصوصية تامة وأمان متكامل",
    description:
      "تصميم وتركيب سواتر المنازل والاستراحات بخامات عالية الجودة (حديد، قماش، خشب معالج) تمنحك الخصوصية الكاملة والمظهر الأنيق.",
    image: "/images/sawater.jpg",
    imageAlt: "سواتر منازل واستراحات عصرية",
    features: [
      "سواتر المنازل والاستراحات",
      "سواتر الخصوصية والحماية",
      "أنواع الخامات والتصاميم",
      "معرض صور",
    ],
    href: "/services#sawater",
    Icon: Shield,
  },
  {
    id: "hanager",
    slug: "hanager",
    title: "الهناجر",
    subtitle: "منشآت حديدية بمواصفات هندسية",
    description:
      "بناء وتشييد الهناجر والمستودعات التجارية والصناعية بهياكل فولاذية قوية وعزل حراري ومائي متكامل وفق أعلى المعايير.",
    image: "/images/hanager.jpg",
    imageAlt: "هناجر ومستودعات تجارية وصناعية",
    features: [
      "هناجر ومستودعات",
      "هناجر تجارية وصناعية",
      "التصاميم والاستخدامات",
      "صور توضيحية واقعية",
    ],
    href: "/services#hanager",
    Icon: Warehouse,
  },
  {
    id: "mazallat",
    slug: "mazallat",
    title: "المظلات",
    subtitle: "تظليل عصري وحماية من الشمس",
    description:
      "تفصيل وتركيب مظلات السيارات والحدائق والأحواش بتصاميم عصرية وخامات مقاومة للحرارة والأمطار تضفي لمسة جمالية للمكان.",
    image: "/images/mazallat.jpg",
    imageAlt: "مظلات سيارات وحدائق حديثة",
    features: [
      "مظلات السيارات",
      "مظلات المنازل والأحواش",
      "مظلات الحدائق والجلسات",
      "أنواع التصاميم والخامات",
    ],
    href: "/services#mazallat",
    Icon: Umbrella,
  },
];

export default function MainCategoriesSection({
  settings = {},
}: {
  settings?: SiteSettings;
}) {
  const categoriesList = MAIN_CATEGORIES.map((item) => {
    if (item.id === "shabouk") {
      return {
        ...item,
        title: settings.fencesTitle?.trim() || item.title,
        subtitle: settings.fencesEyebrow?.trim() || item.subtitle,
        description: settings.fencesDescription?.trim() || item.description,
        image: settings.categoryHomeImageUrls?.fences || item.image,
      };
    }
    return item;
  });

  return (
    <section id="services" className="relative architectural-pattern py-10 sm:py-28 bg-[#fbfaf6]" dir="rtl">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-2xl text-center mb-8 sm:mb-16">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/35 bg-[#f5f2e9] px-4 py-1.5 text-xs font-black text-[#0f2c22]">
            <span className="h-2 w-2 rounded-full bg-[#d4af37]" />
            أقسامنا الرئيسية
          </span>
          <h2 className="mt-4 text-3xl font-black text-[#0d231b] sm:text-4xl lg:text-5xl">
            حلول متكاملة بأعلى معايير <span className="text-[#173a31] underline decoration-[#d4af37]/60 decoration-4 underline-offset-8">الجودة</span>
          </h2>
          <p className="mt-4 text-base text-[#495c53] sm:text-lg">
            نقدم أربعة قطاعات رئيسية متخصصة تلبي احتياجات المشاريع السكنية، التجارية، والزراعية بإتقان تام.
          </p>
        </div>

        <div className="grid gap-4 sm:gap-7 md:grid-cols-2">
          {categoriesList.map((item, idx) => {
            const Icon = item.Icon;
            const num = `0${idx + 1}`;
            return (
              <article
                key={item.id}
                id={item.id}
                className="group flex flex-col overflow-hidden rounded-2xl sm:rounded-3xl border border-[#0f2c22]/10 bg-white shadow-[0_12px_36px_rgba(13,35,27,0.06)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_48px_rgba(13,35,27,0.12)]"
              >
                <div className="relative h-44 sm:h-72 w-full overflow-hidden bg-[#0f2c22]">
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    unoptimized
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#091c15]/85 via-[#091c15]/25 to-transparent" />
                  <span className="absolute top-4 left-5 font-mono text-4xl font-black text-white/20 select-none">
                    {num}
                  </span>
                  <div className="absolute bottom-4 right-5 left-5 flex items-end justify-between gap-3">
                    <div>
                      <span className="inline-block text-xs font-bold text-[#e5b842] mb-1">
                        {item.subtitle}
                      </span>
                      <h3 className="text-2xl sm:text-3xl font-black text-white">
                        {item.title}
                      </h3>
                    </div>
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#d4af37] text-[#0d231b] shadow-lg">
                      <Icon size={24} strokeWidth={2.2} />
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-4 sm:p-8">
                  <div>
                    <p className="text-sm sm:text-base leading-relaxed text-[#495c53]">
                      {item.description}
                    </p>
                    <ul className="mt-3 sm:mt-5 grid grid-cols-1 sm:grid-cols-2 gap-1.5 sm:gap-2.5">
                      {item.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-center gap-2 text-xs sm:text-sm font-bold text-[#0f2c22]"
                        >
                          <CheckCircle2 size={15} className="text-[#d4af37] shrink-0" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-4 pt-3.5 sm:mt-7 sm:pt-5 border-t border-[#081812]/10 flex items-center justify-between">
                    <Link
                      href={item.href}
                      className="btn-secondary px-5 py-2.5 sm:px-6 sm:py-3 text-xs sm:text-sm"
                    >
                      <span>استكشاف التفاصيل</span>
                      <ArrowLeft size={16} />
                    </Link>
                    <Link
                      href="/gallery"
                      className="text-xs font-bold text-[#495c53] hover:text-[#0f2c22] transition underline underline-offset-4"
                    >
                      شاهد الأعمال
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
