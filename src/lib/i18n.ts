// Two languages, each written on its own (not machine-translated).
// English lives at "/", Bengali at "/bn" (same paths underneath: /doctors ↔ /bn/doctors),
// so search engines can index both and people can share a Bengali link.

export type Lang = "en" | "bn";
export const LANGS: Lang[] = ["en", "bn"];

// "/doctors" → "/bn/doctors" for Bengali; keeps query and hash ("/#faq" → "/bn#faq")
export function lp(lang: Lang, href: string): string {
  if (lang === "en" || !href.startsWith("/")) return href;
  if (href === "/") return "/bn";
  if (href.startsWith("/#") || href.startsWith("/?")) return "/bn" + href.slice(1);
  return "/bn" + href;
}

export const langOf = (pathname: string): Lang => (pathname === "/bn" || pathname.startsWith("/bn/") ? "bn" : "en");

// the path without the /bn prefix
export function basePath(pathname: string): string {
  if (langOf(pathname) === "en") return pathname;
  const rest = pathname.slice(3);
  return rest === "" ? "/" : rest;
}

// same page in the other language
export const otherLangPath = (pathname: string): string =>
  langOf(pathname) === "bn" ? basePath(pathname) : lp("bn", pathname);

// Bengali digits for numbers shown in Bengali text
const BN_DIGITS = "০১২৩৪৫৬৭৮৯";
export const num = (lang: Lang, n: number | string): string =>
  lang === "bn" ? String(n).replace(/[0-9]/g, (d) => BN_DIGITS[+d]) : String(n);
