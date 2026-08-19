function env(name: string, fallback: string) {
  const value = process.env[name]?.trim();
  return value || fallback;
}

function digits(value: string) {
  return value.replace(/\D/g, "");
}

function withHttps(host: string) {
  const clean = host.trim().replace(/\/$/, "");
  if (!clean) return "";
  return /^https?:\/\//i.test(clean) ? clean : `https://${clean}`;
}

export const site = {
  nameAr: "بال إيليت",
  nameEn: "PalElite SuaveTie",
  taglineAr: "الموزع الرسمي في فلسطين لربطات عنق",
  taglineEn: "THE OFFICIAL DISTRIBUTOR IN PALESTINE",
  siteUrl: withHttps(env("NEXT_PUBLIC_SITE_URL", "")),
  website: env("NEXT_PUBLIC_WEBSITE_URL", "https://palelite-store.com/"),
  facebook: env(
    "NEXT_PUBLIC_FACEBOOK_URL",
    "https://www.facebook.com/profile.php?id=61581557669238",
  ),
  instagram: env(
    "NEXT_PUBLIC_INSTAGRAM_URL",
    "https://www.instagram.com/palelite_suavetie",
  ),
  tiktok: env("NEXT_PUBLIC_TIKTOK_URL", "https://palelite-store.com/"),
  whatsapp: digits(env("NEXT_PUBLIC_WHATSAPP", "970569569982")),
  collections: {
    shop: "https://palelite-store.com/",
    standard: "https://palelite-store.com/collections/standard-multicolor-ties",
    belt: "https://palelite-store.com/collections/hole-free-leather-belts",
    premium: "https://palelite-store.com/collections/premium-printed-silk-ties",
    luxury: "https://palelite-store.com/collections/luxury-woven-silk-ties",
  },
};

export function publicOrigin() {
  if (site.siteUrl) return site.siteUrl;
  if (typeof window !== "undefined") return window.location.origin;
  return "";
}

export function publicUrl(path = "/") {
  const origin = publicOrigin().replace(/\/$/, "");
  const suffix = path === "/" ? "" : path.startsWith("/") ? path : `/${path}`;
  return `${origin}${suffix}`;
}

export function whatsappLink(
  message = "مرحبا PalElite، بدي أستفسر عن المنتجات 👔",
) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}
