// সাইটের সব নেভিগেশন এক জায়গায়

// হেডারের তৃতীয় সারি (ক্যাটাগরি মেনু)
export const mainNav = [
  { href: "/", label: "হোম" },
  { href: "/doctors", label: "ডাক্তার" },
  { href: "/hospitals", label: "হাসপাতাল ও ল্যাব" },
  { href: "/blood", label: "রক্তদাতা" },
  { href: "/nurses", label: "নার্স ও হোম কেয়ার" },
  { href: "/ambulance", label: "অ্যাম্বুলেন্স" },
  { href: "/health-card", label: "হেলথ কার্ড" },
] as const;

// "আরো" ড্রপডাউন — এখনো পাতা নেই, তাই ক্লিক হয় না ("শীঘ্রই")
export const moreNav = ["অনলাইন পরামর্শ", "সাশ্রয়ী ওষুধ", "ফ্রি মেডিকেল ক্যাম্প"] as const;

// হেডারের প্রথম সারির ছোট লিংক
export const topLinks = [
  { href: "/join", label: "সেবাদাতা হোন" },
  { href: "/health-tips", label: "স্বাস্থ্য তথ্য" },
] as const;

export const EMERGENCY_TEL = "tel:999"; // জাতীয় জরুরি সেবা

export const isActive = (pathname: string, href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
