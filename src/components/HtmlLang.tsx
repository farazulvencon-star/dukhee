"use client";

import { useEffect } from "react";
import type { Lang } from "@/lib/i18n";

// Keeps <html lang> in step with the page language (the root layout is shared by both).
export default function HtmlLang({ lang }: { lang: Lang }) {
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  return null;
}
