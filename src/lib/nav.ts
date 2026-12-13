// সাইটের সব নেভিগেশন এক জায়গায়
export const mainNav = [
  { href: "/doctors", label: "ডাক্তার" },
  { href: "/hospitals", label: "হাসপাতাল" },
  { href: "/blood", label: "রক্তদাতা" },
  { href: "/nurses", label: "নার্স" },
] as const;

export const EMERGENCY_TEL = "tel:999"; // জাতীয় জরুরি সেবা
