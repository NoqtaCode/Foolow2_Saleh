import { MessageCircle, ArrowUpLeft } from "lucide-react";

export default function QuoteBannerSection({
  whatsappNumber = "966502237446",
}: {
  whatsappNumber?: string;
}) {
  const cleanWa = whatsappNumber.replace(/\D/g, "") || "966502237446";
  const waHref = `https://wa.me/${cleanWa}?text=${encodeURIComponent(
    "السلام عليكم ورحمة الله، أرغب في طلب عرض سعر لتنفيذ أحد أعمالكم (شبوك / سواتر / هناجر / مظلات)."
  )}`;

  return (
    <section className="py-8 sm:py-20 bg-[#fbfaf6]" dir="rtl">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-8 lg:px-12">
        <div className="relative overflow-hidden rounded-2xl sm:rounded-[2rem] bg-gradient-to-br from-[#0d231b] via-[#133327] to-[#091c15] px-5 py-8 sm:px-12 sm:py-16 shadow-[0_24px_60px_rgba(13,35,27,0.2)] border border-[#d4af37]/30">
          <div className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full bg-[#d4af37]/15 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -right-16 h-72 w-72 rounded-full bg-[#d4af37]/10 blur-3xl" />

          <div className="relative z-10 flex flex-col items-start justify-between gap-5 sm:gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/40 bg-[#d4af37]/15 px-3.5 py-1 text-xs font-black text-[#e5b842]">
                استشارة ومعاينة مجانية
              </span>
              <h2 className="mt-4 text-3xl font-black text-white sm:text-4xl">
                هل تحتاج إلى تنفيذ أحد أعمالنا؟
              </h2>
              <p className="mt-3 text-base leading-relaxed text-white/85 sm:text-lg">
                تواصل معنا الآن للحصول على تسعيرة دقيقة ومخصصة لمشروعك، سواء كان شبوك مزارع، سواتر خصوصية، هناجر، أو مظلات عصرية.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <a
                href={waHref}
                target="_blank"
                rel="noreferrer"
                className="btn-primary min-h-14 px-8 text-sm sm:text-base"
              >
                <MessageCircle size={20} />
                <span>اطلب عرض سعر الآن</span>
                <ArrowUpLeft size={18} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
