import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpLeft, MessageCircle } from "lucide-react";
import SiteNavbar from "../components/layout/SiteNavbar";
import Footer from "../components/layout/Footer";
import MainCategoriesSection from "../components/sections/MainCategoriesSection";
import WhyChooseUsSection from "../components/sections/WhyChooseUsSection";
import { type GalleryItem } from "../components/sections/FilterableGallerySection";
import ProudWorksSection from "../components/sections/ProudWorksSection";
import QuoteBannerSection from "../components/sections/QuoteBannerSection";
import SplashScreen from "../components/ui/SplashScreen";
import { BRAND_NAME, categories } from "../lib/brand";
import { safeFetchFresh } from "../lib/sanity";
import { getPublicSiteSettings } from "../lib/site-settings";

export const dynamic = "force-dynamic";

function mapSanityCategory(cat: string): { key: GalleryItem["category"]; label: string } {
  if (cat === "sawater") return { key: "sawater", label: "السواتر" };
  if (cat === "hanager") return { key: "hanager", label: "الهناجر" };
  if (cat === "mazallat") return { key: "mazallat", label: "المظلات" };
  return { key: "shabouk", label: "الشبوك" };
}

export default async function Home() {
  const [settings, rawProjects] = await Promise.all([
    getPublicSiteSettings(),
    safeFetchFresh<{ _id: string; title?: string; category: string; imageUrl: string }[]>(
      `*[_type in ["project", "gallery"] && (status == "published" || _type == "gallery") && (defined(image.asset->url) || defined(mainImage.asset->url))]
        | order(_createdAt desc)[0...100] {
          _id,
          title,
          category,
          "imageUrl": coalesce(image.asset->url, mainImage.asset->url)
        }`,
      []
    ),
  ]);

  const galleryItems: GalleryItem[] = (rawProjects || [])
    .filter((p) => Boolean(p.imageUrl))
    .map((p) => {
      const mapped = mapSanityCategory(p.category);
      return {
        id: p._id,
        title: p.title?.trim() || `مشروع ${mapped.label}`,
        category: mapped.key,
        categoryLabel: mapped.label,
        imageUrl: p.imageUrl,
      };
    });

  const siteSettings = settings ?? {};
  const siteName = siteSettings.siteName?.trim() || BRAND_NAME;
  const rawWhatsapp = (siteSettings.whatsapp || siteSettings.phone || "0502237446").replace(/\D/g, "");
  const waNumber = rawWhatsapp.startsWith("05")
    ? `966${rawWhatsapp.slice(1)}`
    : rawWhatsapp.startsWith("5")
    ? `966${rawWhatsapp}`
    : rawWhatsapp || "966502237446";

  const quoteWaHref = `https://wa.me/${waNumber}?text=${encodeURIComponent(
    "السلام عليكم ورحمة الله، أرغب في طلب عرض سعر لتنفيذ مشروع (شبوك / سواتر / هناجر / مظلات)."
  )}`;

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#fbfaf6] text-[#0d231b]" dir="rtl">
      <SplashScreen siteName={siteName} />
      <SiteNavbar overlay />

      <main>
        {/* الواجهة الرئيسية Hero Section */}
        <section
          id="home"
          className="relative isolate flex min-h-[100svh] sm:min-h-[760px] lg:min-h-[860px] items-end md:items-center overflow-hidden bg-[#091c15]"
        >
          <picture className="pointer-events-none absolute inset-0 -z-20 block h-full w-full">
            <source media="(max-width: 767px)" srcSet={siteSettings.heroImageUrl || "/images/hero-mobile.jpg"} />
            <img
              src={siteSettings.heroImageUrl || "/images/hero-desktop.jpg"}
              alt={siteSettings.heroImageAlt || "شبوك مزارع وبوابة حديثة عند الغروب"}
              fetchPriority="high"
              decoding="async"
              className="h-full w-full object-cover object-center"
            />
          </picture>
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#091c15]/95 via-[#091c15]/45 to-transparent md:bg-gradient-to-l md:from-[#091c15]/90 md:via-[#0f2c22]/60 md:to-[#091c15]/20" />
          <div className="hidden md:block absolute inset-0 -z-10 bg-gradient-to-t from-[#091c15]/80 via-transparent to-[#091c15]/35" />

          <div className="mx-auto w-full max-w-[1360px] px-4 pb-16 pt-48 sm:px-8 sm:pb-24 sm:pt-52 lg:px-12">
            <div className="max-w-[780px] animate-fade-up">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/40 bg-[#0f2c22]/75 px-3 py-1 text-[11px] sm:text-sm font-bold text-[#e5b842] shadow-sm backdrop-blur-md">
                <span className="h-1.5 w-1.5 sm:h-2 sm:w-2 rounded-full bg-[#d4af37]" />
                {siteSettings.heroBadge || "إتقان هندسي وجودة تدوم"}
              </span>

              <h1 className="mt-3 sm:mt-6 text-2xl font-black leading-[1.35] text-white sm:text-5xl sm:leading-[1.25] lg:text-6xl">
                {siteSettings.heroTitle?.trim() || "شبوك وسواتر وهناجر ومظلات"}
                <br />
                <span className="text-white md:text-[#e5b842]">
                  {siteSettings.heroSubTitle?.trim() || "بأعلى معايير الجودة."}
                </span>
              </h1>

              <p className="mt-2 sm:mt-5 max-w-xl text-xs leading-6 text-white/95 sm:text-lg sm:leading-9">
                {siteSettings.heroDescription?.trim() ||
                  "حلول متكاملة بمواصفات فنية دقيقة وتصاميم عصرية."}
              </p>

              <div className="mt-6 sm:mt-9 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
                <a
                  href={quoteWaHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-12 sm:min-h-14 w-full sm:w-auto items-center justify-center gap-2.5 sm:gap-3 rounded-full bg-gradient-to-r from-[#d4af37] via-[#e5b842] to-[#c99732] px-6 sm:px-8 text-sm sm:text-base font-black text-[#0d231b] shadow-[0_10px_28px_rgba(212,175,55,0.35)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_36px_rgba(212,175,55,0.5)] active:scale-95"
                >
                  <MessageCircle size={18} className="sm:w-5 sm:h-5" />
                  <span>اطلب عرض سعر الآن</span>
                  <ArrowUpLeft size={16} className="sm:w-[18px] sm:h-[18px]" />
                </a>

                <Link
                  href="#services"
                  className="inline-flex min-h-12 sm:min-h-14 w-full sm:w-auto items-center justify-center gap-2.5 rounded-full border border-white/30 bg-white/10 px-6 sm:px-7 text-sm sm:text-base font-bold text-white backdrop-blur-md transition-all duration-300 hover:border-[#e5b842] hover:bg-white/20 hover:text-[#e5b842]"
                >
                  <span>استكشف خدماتنا</span>
                  <ArrowDown size={16} className="sm:w-[18px] sm:h-[18px]" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* الأقسام الأربعة الرئيسية: الشبوك، السواتر، الهناجر، المظلات */}
        <MainCategoriesSection settings={siteSettings} />

        <div className="gold-divider mx-auto max-w-[1360px]" />

        {/* قسم لماذا تختارنا؟ */}
        <WhyChooseUsSection />

        <div className="gold-divider mx-auto max-w-[1360px]" />

        {/* قسم نفخر بأعمالنا */}
        <ProudWorksSection items={galleryItems} />

        {/* لافتة طلب عرض سعر */}
        <QuoteBannerSection whatsappNumber={waNumber} />
      </main>

      <Footer />
    </div>
  );
}
