// Two languages on the same addresses: the page is shown in the visitor's chosen
// language (cookie "lang", set by the header switch). English is the default.
// Each language is written on its own (not machine-translated): components keep
// their text in a `T = { en, bn }` object and take a `lang` prop.

export type Lang = "en" | "bn";
export const LANG_COOKIE = "lang";
export const toLang = (v: string | undefined | null): Lang => (v === "bn" ? "bn" : "en");

// Bengali digits for numbers shown in Bengali text
const BN_DIGITS = "০১২৩৪৫৬৭৮৯";
export const num = (lang: Lang, n: number | string): string =>
  lang === "bn" ? String(n).replace(/[0-9]/g, (d) => BN_DIGITS[+d]) : String(n);
