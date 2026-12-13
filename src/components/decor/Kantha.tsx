/*
 * দূঃখির নিজস্ব নকশা-ভাষা: নকশিকাঁথার "রানিং স্টিচ" (ফোঁড়), পদ্ম মোটিফ ও হৃদস্পন্দন।
 * সব রং currentColor — যেখানে বসবে সেখানকার টোকেন রং নেবে।
 */
import { cn } from "@/lib/cn";

// কাঁথার ফোঁড়ের মতো ড্যাশ লাইন (বিভাজক)
export function StitchLine({ className }: { className?: string }) {
  return (
    <svg aria-hidden className={cn("h-2 w-full", className)} preserveAspectRatio="none" viewBox="0 0 100 2">
      <line x1="1" y1="1" x2="99" y2="1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeDasharray="4 4" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

// ঢেউ খেলানো ফোঁড় — সেকশনের মাঝে ছোট অলংকার
export function StitchWave({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 120 12" className={cn("h-3 w-28", className)} fill="none">
      <path d="M2 6 Q 12 0 22 6 T 42 6 T 62 6 T 82 6 T 102 6 T 118 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeDasharray="5 5" />
    </svg>
  );
}

// নকশিকাঁথার সবচেয়ে প্রচলিত মোটিফ — পদ্ম (রেখাচিত্র, ফোঁড়ের মতো)
export function Lotus({ className, dashed = true }: { className?: string; dashed?: boolean }) {
  const s = { stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round" as const, fill: "none", strokeDasharray: dashed ? "3 3.5" : undefined };
  return (
    <svg aria-hidden viewBox="0 0 120 120" className={className}>
      <circle cx="60" cy="60" r="56" {...s} />
      <circle cx="60" cy="60" r="46" {...s} strokeDasharray="1 5" />
      {Array.from({ length: 8 }).map((_, i) => (
        <path key={i} d="M60 60 C 50 44, 52 26, 60 16 C 68 26, 70 44, 60 60 Z" transform={`rotate(${i * 45} 60 60)`} {...s} />
      ))}
      {Array.from({ length: 8 }).map((_, i) => (
        <path key={`s${i}`} d="M60 60 C 55 50, 56 40, 60 34 C 64 40, 65 50, 60 60 Z" transform={`rotate(${i * 45 + 22.5} 60 60)`} {...s} />
      ))}
      <circle cx="60" cy="60" r="7" {...s} strokeDasharray={undefined} />
    </svg>
  );
}

// ফোঁড়ে আঁকা হৃদস্পন্দন — হিরোর সিগনেচার
export function PulseStitch({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 320 40" className={cn("pulse-stitch", className)} fill="none">
      <path
        d="M2 22 H110 L122 22 L130 8 L140 34 L150 4 L160 30 L168 22 H318"
        stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
        pathLength={100}
      />
    </svg>
  );
}

// পুরো জায়গা জুড়ে হালকা কাঁথা-ফোঁড়ের প্যাটার্ন (পটভূমি)
export function KanthaPattern({ className, id = "kantha" }: { className?: string; id?: string }) {
  return (
    <svg aria-hidden className={cn("pointer-events-none absolute inset-0 h-full w-full", className)}>
      <defs>
        <pattern id={id} width="56" height="28" patternUnits="userSpaceOnUse">
          <path d="M0 7 Q 14 1 28 7 T 56 7" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeDasharray="3 4" fill="none" />
          <path d="M0 21 Q 14 15 28 21 T 56 21" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeDasharray="3 4" fill="none" opacity=".55" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}
