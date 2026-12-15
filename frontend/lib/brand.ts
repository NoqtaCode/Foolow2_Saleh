export const BRAND_NAME = "شبوك وسواتر وهناجر ومظلات";

export const BRAND_DESCRIPTION =
  "حلول متخصصة في تركيب الشبوك والسواتر والهناجر والمظلات بأعلى معايير الجودة والالتزام بالمواعيد.";

export const categories = [
  {
    slug: "fences",
    title: "الشبوك",
    eyebrow: "حماية تحدد المساحة",
    description: "حلول شبوك تناسب حدود الأرض وطبيعة استخدامها، بتنفيذ مرتب وتفاصيل واضحة.",
    image: "/images/shabouk.jpg",
    imageAlt: "شبك معدني يحدد حدود أرض مفتوحة",
  },
  {
    slug: "sawater",
    title: "السواتر",
    eyebrow: "خصوصية وأمان متكامل",
    description: "تصميم وتركيب سواتر المنازل والاستراحات بخامات عالية الجودة ومظهر أنيق.",
    image: "/images/sawater.jpg",
    imageAlt: "سواتر منازل واستراحات عصرية",
  },
  {
    slug: "hanager",
    title: "الهناجر",
    eyebrow: "منشآت حديدية بمواصفات هندسية",
    description: "بناء وتشييد الهناجر والمستودعات التجارية والصناعية بهياكل فولاذية قوية.",
    image: "/images/hanager.jpg",
    imageAlt: "هناجر ومستودعات تجارية وصناعية",
  },
  {
    slug: "mazallat",
    title: "المظلات",
    eyebrow: "تظليل عصري وحماية من الشمس",
    description: "تفصيل وتركيب مظلات السيارات والحدائق والأحواش بتصاميم عصرية وخامات متينة.",
    image: "/images/mazallat.jpg",
    imageAlt: "مظلات سيارات وحدائق حديثة",
  },
] as const;

export const sanityCategoryValues: Record<string, string[]> = {
  fences: ["fences", "shabouk"],
  sawater: ["sawater"],
  hanager: ["hanager"],
  mazallat: ["mazallat"],
};

export function getCategory(slug: string) {
  return categories.find((category) => category.slug === slug);
}
