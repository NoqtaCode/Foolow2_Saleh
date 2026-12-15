import Image from "next/image";
import Link from "next/link";
import {
  CheckCircle2,
  Fence,
  MessageCircle,
  Phone,
  Shield,
  Sparkles,
  Umbrella,
  Warehouse,
} from "lucide-react";
import SiteNavbar from "../../components/layout/SiteNavbar";
import Footer from "../../components/layout/Footer";
import { BRAND_NAME, categories } from "../../lib/brand";
import { getPublicSiteSettings } from "../../lib/site-settings";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  const settings = await getPublicSiteSettings();
  const siteName = settings.siteName || BRAND_NAME;
  return {
    title: `خدماتنا المتخصصة | ${siteName}`,
    description:
      "خدمات متكاملة في تركيب الشبوك، السواتر، الهناجر والمستودعات، والمظلات بأعلى معايير الجودة والالتزام بالمواعيد.",
  };
}

const SERVICE_SECTIONS = [
  {
    id: "fences",
    badge: "القسم الأول",
    title: "الشبوك",
    description:
      "تنفيذ كافة أنواع الشبوك الزراعية والأمنية بأعلى مواصفات المتانة، مع أعمدة مجلفنة وقواعد خرسانية مقاومة للعوامل الجوية.",
    Icon: Fence,
    items: [
      {
        title: "شبوك المزارع والأراضي",
        desc: "تسوير المزارع والاستراحات والأراضي المفتوحة بأسلاك مجلفنة عالية الشد.",
        points: ["سماكات متعددة حسب الطلب", "قواعد خرسانية مسلحة", "مقاومة للصدأ والحرارة"],
      },
      {
        title: "شبوك الحماية والتسوير الأمني",
        desc: "شبوك أمنية مزودة بأسلاك شائكة ومجلفنة لحماية المنشآت والمواقع.",
        points: ["أسلاك شائكة حلزونية", "أعمدة حديدية ثقيلة", "تنفيذ دقيق وسريع"],
      },
      {
        title: "بوابات الشبوك والمزارع",
        desc: "تصنيع وتركيب بوابات حديدية سحب ومفصلية متناسقة مع السياج.",
        points: ["أقفال ومفصلات متينة", "دهانات مقاومة للعوامل الجوية", "مقاسات مخصصة"],
      },
    ],
  },
  {
    id: "sawater",
    badge: "القسم الثاني",
    title: "السواتر",
    description:
      "تصميم وتركيب سواتر المنازل والاستراحات بخامات عالية الجودة تمنحك الخصوصية الكاملة والأمان والمظهر الأنيق.",
    Icon: Shield,
    items: [
      {
        title: "سواتر حديد مجدول وشرائح",
        desc: "سواتر حديدية عصرية توفر خصوصية تامة مع تمرير الهواء بشكل مدروس.",
        points: ["دهانات فرن حراري", "ألوان متعددة حسب الواجهة", "متانة وعمر افتراضي طويل"],
      },
      {
        title: "سواتر قماش PVC وبولي إيثيلين",
        desc: "خيار عملي واقتصادي بخامات كورية وألمانية عالية الجودة.",
        points: ["عزل للرؤية والشمس", "مقاومة للتمزق والأمطار", "تركيب سريع ونظيف"],
      },
      {
        title: "سواتر الخشب المعالج (WPC)",
        desc: "تجمع بين فخامة المظهر الخشبي ومتانة الحديد لمنازل الفلل والقصور.",
        points: ["مظهر ديكوري فاخر", "مقاومة للرطوبة والحشرات", "لا تحتاج صيانة متكررة"],
      },
    ],
  },
  {
    id: "hanager",
    badge: "القسم الثالث",
    title: "الهناجر",
    description:
      "بناء وتشييد الهناجر والمستودعات التجارية والصناعية بهياكل فولاذية قوية وعزل حراري ومائي متكامل وفق أعلى المعايير.",
    Icon: Warehouse,
    items: [
      {
        title: "هناجر ومستودعات تجارية",
        desc: "تصميم وتنفيذ مستودعات التخزين والمراكز التجارية بمساحات واسعة.",
        points: ["هياكل فولاذية معتمدة", "سندويش بانل عازل", "توزيع هندسي للمساحات"],
      },
      {
        title: "هناجر صناعية وورش",
        desc: "إنشاء هناجر المصانع والورش بقدرة تحمل عالية وتهوية وإضاءة مدروسة.",
        points: ["قواعد خرسانية هندسية", "مقاومة للرياح والأحمال", "إشراف فني متكامل"],
      },
      {
        title: "تغطيات وملاحق حديدية",
        desc: "تنفيذ التغطيات الحديدية والملاحق الإضافية بسرعة وإتقان.",
        points: ["عزل مائي وحراري", "تشطيبات متكاملة", "الالتزام بجدول التسليم"],
      },
    ],
  },
  {
    id: "mazallat",
    badge: "القسم الرابع",
    title: "المظلات",
    description:
      "تفصيل وتركيب مظلات السيارات والحدائق والأحواش بتصاميم عصرية وخامات مقاومة للحرارة والأمطار تضفي لمسة جمالية للمكان.",
    Icon: Umbrella,
    items: [
      {
        title: "مظلات السيارات",
        desc: "حماية متكاملة للسيارات من حرارة الشمس والأمطار بتصاميم معلقة بدون أعمدة مزعجة.",
        points: ["تغطية PVC وبولي إيثيلين", "تثبيت قوي وآمن", "تصاميم حديثة وأنيقة"],
      },
      {
        title: "مظلات المنازل والأحواش",
        desc: "تظليل المداخل والأسطح والأحواش بما يتناسب مع ديكور المنزل.",
        points: ["مظلات لكسان شفافة ومظللة", "مظلات خشبية وحديدية", "عزل حراري ممتاز"],
      },
      {
        title: "مظلات الحدائق والجلسات",
        desc: "برجولات وجلسات خارجية فاخرة للاستراحات والحدائق المنزلية.",
        points: ["تصاميم برجولات عصرية", "إمكانية إضافة إضاءة مخفية", "مقاومة للظروف المناخية"],
      },
    ],
  },
];

export default async function ServicesPage() {
  const settings = await getPublicSiteSettings();
  const phone = settings.phone?.replace(/[^\d+]/g, "") || "0502237446";
  const rawWhatsapp = (settings.whatsapp || phone).replace(/\D/g, "");
  const waNumber = rawWhatsapp.startsWith("05")
    ? `966${rawWhatsapp.slice(1)}`
    : rawWhatsapp.startsWith("5")
    ? `966${rawWhatsapp}`
    : rawWhatsapp || "966502237446";

  const waHref = `https://wa.me/${waNumber}?text=${encodeURIComponent(
    "السلام عليكم ورحمة الله، أرغب في الاستفسار وطلب عرض سعر لخدماتكم."
  )}`;

  return (
    <div className="min-h-screen bg-[#faf8f2] text-[#081812]" dir="rtl">
      <SiteNavbar />

      <main className="mx-auto max-w-[1360px] px-4 pb-20 pt-44 sm:px-8 sm:pt-48 lg:px-12">
        {/* الهيدر */}
        <section className="relative overflow-hidden rounded-[2rem] bg-[#081812] text-white px-6 py-12 sm:px-12 sm:py-16 shadow-2xl border border-[#d4af37]/25">
          <div className="relative z-10 max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/35 bg-[#113327] px-4 py-1.5 text-xs font-bold text-[#e5b842]">
              <Sparkles size={14} /> خدماتنا المتخصصة
            </span>
            <h1 className="mt-5 text-3xl font-black leading-[1.3] sm:text-5xl">
              حلول متكاملة للشبوك والسواتر{" "}
              <span className="text-[#e5b842]">والهناجر والمظلات</span>
            </h1>
            <p className="mt-4 text-sm sm:text-base leading-8 text-[#d1d5db]">
              نقدم أربعة قطاعات رئيسية متخصصة بأعلى مواصفات الجودة الهندسية والالتزام بالمواعيد.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              {SERVICE_SECTIONS.map((sec) => {
                const Icon = sec.Icon;
                return (
                  <a
                    key={sec.id}
                    href={`#${sec.id}`}
                    className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/35 bg-[#113327] px-5 py-2.5 text-xs sm:text-sm font-black text-white transition hover:bg-[#d4af37] hover:text-[#081812]"
                  >
                    <Icon size={16} />
                    <span>{sec.title}</span>
                  </a>
                );
              })}
            </div>
          </div>
        </section>

        {/* الأقسام الأربعة */}
        <div className="mt-12 space-y-12 sm:space-y-16">
          {SERVICE_SECTIONS.map((sec) => {
            const Icon = sec.Icon;
            const cat = categories.find((c) => c.slug === sec.id);
            const img =
              sec.id === "fences"
                ? settings.categoryHomeImageUrls?.fences || cat?.image || ""
                : cat?.image || "";

            return (
              <section key={sec.id} id={sec.id} className="scroll-mt-36">
                <div className="overflow-hidden rounded-[2rem] bg-[#081812] text-white p-6 sm:p-10 border border-[#d4af37]/25 shadow-xl">
                  <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
                    <div>
                      <span className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/35 bg-[#113327] px-3.5 py-1 text-xs font-black text-[#e5b842]">
                        <Icon size={14} /> {sec.badge}
                      </span>
                      <h2 className="mt-4 text-3xl font-black sm:text-4xl">{sec.title}</h2>
                      <p className="mt-3 text-sm sm:text-base leading-7 text-[#d1d5db]">
                        {sec.description}
                      </p>
                      <div className="mt-6 flex flex-wrap gap-3">
                        <a href={waHref} target="_blank" rel="noreferrer" className="btn-primary px-6 py-3 text-xs sm:text-sm">
                          <MessageCircle size={16} />
                          <span>اطلب عرض سعر</span>
                        </a>
                        <Link
                          href={`/projects/${sec.id}`}
                          className="btn-secondary px-6 py-3 text-xs sm:text-sm"
                        >
                          <span>معرض صور {sec.title}</span>
                        </Link>
                      </div>
                    </div>

                    {img && (
                      <div className="relative h-56 sm:h-64 overflow-hidden rounded-2xl border border-[#d4af37]/25">
                        <Image
                          src={img}
                          alt={sec.title}
                          fill
                          unoptimized
                          sizes="(max-width: 1024px) 100vw, 40vw"
                          className="object-cover"
                        />
                      </div>
                    )}
                  </div>
                </div>

                <div className="mt-6 grid gap-5 md:grid-cols-3">
                  {sec.items.map((item) => (
                    <article
                      key={item.title}
                      className="rounded-2xl border border-[#081812]/10 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                    >
                      <h3 className="text-lg font-black text-[#081812]">{item.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#4b5e54]">{item.desc}</p>
                      <ul className="mt-4 space-y-2 border-t border-[#081812]/10 pt-4">
                        {item.points.map((pt) => (
                          <li key={pt} className="flex items-center gap-2 text-xs font-bold text-[#113327]">
                            <CheckCircle2 size={15} className="text-[#d4af37] shrink-0" />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </article>
                  ))}
                </div>
              </section>
            );
          })}
        </div>

        {/* دعوة للتواصل */}
        <section className="mt-14 rounded-[2rem] bg-[#081812] px-6 py-10 text-center text-white border border-[#d4af37]/25">
          <h2 className="text-2xl font-black sm:text-3xl">جاهزون لتنفيذ مشروعك</h2>
          <p className="mt-2 text-sm sm:text-base text-[#d1d5db]">
            تواصل معنا الآن للمعاينة وتحديد المواصفات وتقديم أفضل عرض سعر.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a href={waHref} target="_blank" rel="noreferrer" className="btn-primary px-7 py-3 text-sm">
              <MessageCircle size={18} />
              <span>تواصل عبر واتساب</span>
            </a>
            <a href={`tel:${phone}`} className="btn-secondary px-7 py-3 text-sm">
              <Phone size={18} />
              <span>اتصال مباشر</span>
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
