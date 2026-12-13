// স্টাইল গাইডে দেখানোর জন্য টোকেনের তালিকা। আসল মান globals.css-এর @theme-এ।
export const colorTokens = [
  { name: "primary", hex: "#0F5C66", use: "প্রধান রং, বোতাম, লিংক" },
  { name: "green", hex: "#1F8A62", use: "যাচাইকৃত, সফলতা" },
  { name: "emergency", hex: "#C8324B", use: "শুধু জরুরি ও রক্ত" },
  { name: "rating", hex: "#E9A21B", use: "রেটিং তারা" },
  { name: "background", hex: "#F5FAF9", use: "পাতার পটভূমি" },
  { name: "surface", hex: "#FFFFFF", use: "কার্ড, প্যানেল" },
  { name: "border", hex: "#D9E8E6", use: "বর্ডার, বিভাজক" },
  { name: "text", hex: "#12333A", use: "মূল লেখা" },
  { name: "muted", hex: "#56707A", use: "গৌণ লেখা" },
] as const;

export const supportTokens = [
  { name: "primary-hover", hex: "#0B4A52" },
  { name: "primary-soft", hex: "#E3F0EF" },
  { name: "green-strong", hex: "#17704F" },
  { name: "green-soft", hex: "#E4F3EC" },
  { name: "emergency-hover", hex: "#A9283E" },
  { name: "emergency-soft", hex: "#FBE9EC" },
  { name: "rating-soft", hex: "#FDF3DF" },
] as const;
