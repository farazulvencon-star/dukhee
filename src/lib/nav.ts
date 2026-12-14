// All site navigation in one place

// Header row 3 (category menu)
export const mainNav = [
  { href: "/", label: "Home" },
  { href: "/doctors", label: "Doctors" },
  { href: "/hospitals", label: "Hospitals & Labs" },
  { href: "/blood", label: "Blood Donors" },
  { href: "/nurses", label: "Nurses & Home Care" },
  { href: "/ambulance", label: "Ambulance" },
  { href: "/health-card", label: "Health Card" },
] as const;

// "More" dropdown — no pages yet, so not clickable ("Soon")
export const moreNav = ["Online Consultation", "Affordable Medicine", "Free Medical Camps"] as const;

// Header row 1 small links
export const topLinks = [
  { href: "/join", label: "Become a Provider" },
  { href: "/health-tips", label: "Health Tips" },
] as const;

export const EMERGENCY_TEL = "tel:999"; // Bangladesh national emergency service

export const isActive = (pathname: string, href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

// Social media links (vertical rail on the right + footer).
// href "" = account not ready yet → shown faded, not clickable (no broken links). Fill in when the user gives the URLs.
export const socialLinks = [
  { key: "facebook", label: "Facebook", href: "" },
  { key: "instagram", label: "Instagram", href: "" },
  { key: "linkedin", label: "LinkedIn", href: "" },
  { key: "youtube", label: "YouTube", href: "" },
  { key: "whatsapp", label: "WhatsApp", href: "" },
  { key: "x", label: "X", href: "" },
  { key: "tiktok", label: "TikTok", href: "" },
] as const;
