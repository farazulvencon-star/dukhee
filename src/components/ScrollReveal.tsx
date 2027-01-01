"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/*
 * Scroll animation for the whole site (no library):
 * blocks inside <main> sections fade up as they scroll into view; list items are staggered.
 * Classes are added by JS only, so content stays visible without JS.
 * Skips sections with data-no-reveal (e.g. the hero) and users who prefer reduced motion.
 * Finer control anywhere inside <main>: [data-reveal] (or data-reveal="rise") animates that element;
 * children of [data-stagger] come in one after another (and .draw-line children draw their top line).
 */
export default function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;

    const targets: HTMLElement[] = [];
    document.querySelectorAll<HTMLElement>("main section:not([data-no-reveal])").forEach((section) => {
      if (section.parentElement?.closest("main section")) return; // only top-level sections
      Array.from(section.children).forEach((child) => {
        const el = child as HTMLElement;
        if (el.tagName === "UL") {
          Array.from(el.children).forEach((li, i) => {
            (li as HTMLElement).style.setProperty("--reveal-delay", `${(i % 5) * 70}ms`);
            targets.push(li as HTMLElement);
          });
        } else {
          targets.push(el);
        }
      });
    });

    document.querySelectorAll<HTMLElement>("main [data-reveal]").forEach((el) => {
      if (el.dataset.reveal) el.classList.add(`reveal-${el.dataset.reveal}`);
      if (!targets.includes(el)) targets.push(el);
    });
    document.querySelectorAll<HTMLElement>("main [data-stagger]").forEach((parent) => {
      Array.from(parent.children).forEach((child, i) => {
        const el = child as HTMLElement;
        el.style.setProperty("--reveal-delay", `${Math.min(i, 8) * 110}ms`);
        if (!targets.includes(el)) targets.push(el);
      });
    });

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );

    targets.forEach((el) => {
      if (el.classList.contains("is-visible")) return;
      el.classList.add("reveal");
      io.observe(el);
    });

    return () => io.disconnect();
  }, [pathname]);

  return null;
}
