/** বাংলাদেশি মোবাইল নম্বর → 01XXXXXXXXX (বাংলা অঙ্ক, +88, ফাঁকা সব চলে); ভুল হলে null */
export function normalizePhone(raw: string): string | null {
  const ascii = raw.replace(/[০-৯]/g, (d) => String("০১২৩৪৫৬৭৮৯".indexOf(d)));
  const digits = ascii.replace(/[\s\-()]/g, "").replace(/^\+?88/, "");
  return /^01[3-9]\d{8}$/.test(digits) ? digits : null;
}
