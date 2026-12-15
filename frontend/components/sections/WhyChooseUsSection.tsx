import { Award, Clock, Headphones, Sparkles } from "lucide-react";

const REASONS = [
  {
    title: "الجودة في التنفيذ",
    description:
      "نستخدم أجود الخامات والمواد المعتمدة لضمان المتانة والاستدامة في جميع مشاريع الشبوك والسواتر والهناجر والمظلات.",
    Icon: Award,
  },
  {
    title: "الاهتمام بالتفاصيل",
    description:
      "ندقق في أدق التفاصيل الهندسية والفنية بدءاً من المعاينة وحتى التسليم النهائي ليخرج العمل بأبهى صورة.",
    Icon: Sparkles,
  },
  {
    title: "الالتزام بالمواعيد",
    description:
      "نحترم وقت عملائنا ونلتزم بجداول زمنية واضحة ومحددة لإنجاز المشاريع وتسليمها في الموعد المتفق عليه.",
    Icon: Clock,
  },
  {
    title: "خدمة العملاء",
    description:
      "فريق دعم واستشارات متاح للرد على استفساراتكم وتقديم الحلول الأنسب لميزانيتكم ومتطلبات موقعكم.",
    Icon: Headphones,
  },
];

export default function WhyChooseUsSection() {
  return (
    <section className="py-10 sm:py-24 bg-[#081812] text-[#faf8f2] border-y border-[#d4af37]/20" dir="rtl">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-2xl text-center mb-7 sm:mb-16">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/35 bg-[#113327] px-4 py-1.5 text-xs font-black text-[#e5b842]">
            لماذا تختارنا؟
          </span>
          <h2 className="mt-4 text-3xl font-black text-white sm:text-4xl">
            معايير ثابتة تصنع <span className="text-[#e5b842]">الفارق</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#d1d5db]">
            نجمع بين الخبرة الميدانية والالتزام المهني لنمنحك تجربة تنفيذ مريحة ونتائج تدوم طويلاً.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
          {REASONS.map((reason) => {
            const Icon = reason.Icon;
            return (
              <div
                key={reason.title}
                className="group rounded-2xl sm:rounded-3xl border border-[#d4af37]/20 bg-[#113327]/90 p-4 sm:p-7 shadow-[0_12px_32px_rgba(0,0,0,0.25)] transition-all duration-300 hover:-translate-y-1 hover:border-[#d4af37]/60"
              >
                <div className="mb-3 sm:mb-5 inline-flex h-10 w-10 sm:h-14 sm:w-14 items-center justify-center rounded-xl sm:rounded-2xl bg-[#081812] border border-[#d4af37]/30 text-[#e5b842] transition-colors group-hover:bg-[#d4af37] group-hover:text-[#081812]">
                  <Icon size={20} className="sm:w-[26px] sm:h-[26px]" />
                </div>
                <h3 className="text-sm sm:text-lg font-black text-white">{reason.title}</h3>
                <p className="mt-1.5 sm:mt-2.5 text-xs sm:text-sm leading-relaxed text-[#d1d5db]">
                  {reason.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
