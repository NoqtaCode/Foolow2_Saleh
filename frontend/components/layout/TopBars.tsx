"use client";

import { useEffect, useState } from "react";
import { Calendar, Clock, Megaphone, Sparkles, X } from "lucide-react";

const DEFAULT_ANNOUNCEMENT =
  "عروض خاصة وحصرية على تركيب الشبوك والسواتر والهناجر والمظلات — معاينة مجانية للموقع وتنفيذ بأعلى معايير الجودة والالتزام بالمواعيد!";

export default function TopBars({
  announcementText = DEFAULT_ANNOUNCEMENT,
}: {
  announcementText?: string;
}) {
  const [now, setNow] = useState<Date | null>(null);
  const [showAnnouncement, setShowAnnouncement] = useState(true);

  useEffect(() => {
    setNow(new Date());
    const timer = setInterval(() => {
      setNow(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const timeString = now
    ? new Intl.DateTimeFormat("ar-YE", {
        timeZone: "Asia/Aden",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
      }).format(now)
    : "--:--:--";

  const gregorianString = now
    ? new Intl.DateTimeFormat("ar-YE", {
        timeZone: "Asia/Aden",
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      }).format(now)
    : "";

  const hijriString = now
    ? new Intl.DateTimeFormat("ar-SA-u-ca-islamic-umalqura", {
        timeZone: "Asia/Aden",
        year: "numeric",
        month: "long",
        day: "numeric",
      }).format(now)
    : "";

  return (
    <div className="w-full text-xs" dir="rtl">
      {/* شريط المعلومات العلوي: التاريخ الميلادي والهجري والساعة بتوقيت اليمن */}
      <div className="bg-[#091c15] text-white/90 border-b border-[#d4af37]/20 px-3 py-1.5 sm:px-6">
        <div className="mx-auto flex max-w-[1360px] flex-wrap items-center justify-between gap-2 text-[11px] sm:text-xs">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="inline-flex items-center gap-1.5 text-white/85">
              <Calendar size={13} className="text-[#d4af37] shrink-0" />
              <span>{gregorianString || "جاري التحميل..."}</span>
            </span>
            {hijriString && (
              <span className="hidden sm:inline-flex items-center gap-1.5 text-[#e5b842] font-medium">
                <span>•</span>
                <span>{hijriString}</span>
              </span>
            )}
          </div>

          <div className="flex items-center gap-3 mr-auto sm:mr-0">
            <span className="hidden md:inline-flex items-center gap-1 text-white/75">
              <Sparkles size={12} className="text-[#d4af37]" />
              <span>أهلاً بكم في عالم الجودة والإتقان</span>
            </span>
            <span
              className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#e5b842] border border-[#d4af37]/25"
              title="التوقيت المحلي - اليمن (Asia/Aden)"
            >
              <Clock size={12} className="shrink-0" />
              <span dir="ltr">{timeString}</span>
            </span>
          </div>
        </div>
      </div>

      {/* شريط العروض والإعلانات المتحرك */}
      {showAnnouncement && (
        <div className="relative bg-gradient-to-r from-[#d4af37] via-[#e5b842] to-[#c99732] text-[#0d231b] px-3 py-1.5 sm:px-6 shadow-sm">
          <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-3">
            <div className="flex items-center gap-2 overflow-hidden flex-1">
              <span className="inline-flex items-center gap-1 rounded-full bg-[#0d231b] px-2.5 py-0.5 text-[10px] font-black text-[#e5b842] shrink-0">
                <Megaphone size={11} />
                <span>تنبيه</span>
              </span>
              <div className="overflow-hidden flex-1">
                <div className="animate-marquee font-bold text-xs sm:text-[13px] gap-12">
                  <span>{announcementText}</span>
                  <span aria-hidden="true">{announcementText}</span>
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setShowAnnouncement(false)}
              aria-label="إغلاق شريط الإعلانات"
              className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#0d231b]/15 text-[#0d231b] transition hover:bg-[#0d231b]/25"
            >
              <X size={14} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
