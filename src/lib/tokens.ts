// Token list for the style guide. Real values live in globals.css @theme.
export const colorTokens = [
  { name: "primary", hex: "#14B8A6", use: "Brand fills: buttons, bands, chips" },
  { name: "primary-ink", hex: "#0F766E", use: "Teal text, links and icons" },
  { name: "green", hex: "#1F8A62", use: "Verified, success" },
  { name: "emergency", hex: "#C8324B", use: "Emergency and blood only" },
  { name: "rating", hex: "#E9A21B", use: "Rating stars" },
  { name: "background", hex: "#F5FAF9", use: "Page background" },
  { name: "surface", hex: "#FFFFFF", use: "Cards, panels" },
  { name: "border", hex: "#D6EBE7", use: "Borders, dividers" },
  { name: "text", hex: "#12333A", use: "Main text" },
  { name: "overlay", hex: "#071114", use: "Dark screen behind the video pop-up" },
  { name: "muted", hex: "#56707A", use: "Secondary text" },
] as const;

export const supportTokens = [
  { name: "primary-hover", hex: "#0FA393" },
  { name: "primary-soft", hex: "#E3F6F3" },
  { name: "green-strong", hex: "#17704F" },
  { name: "green-soft", hex: "#E4F3EC" },
  { name: "emergency-hover", hex: "#A9283E" },
  { name: "emergency-soft", hex: "#FBE9EC" },
  { name: "rating-soft", hex: "#FDF3DF" },
] as const;
