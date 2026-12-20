import { cn } from "@/lib/cn";

// ডাক্তারের ছবি; ছবি না থাকলে নামের আদ্যক্ষর (Dr./ডা. বাদ দিয়ে) টিল বৃত্তে
export default function DoctorAvatar({ name, photo, size = "md", className }: { name: string; photo?: string | null; size?: "sm" | "md" | "lg"; className?: string }) {
  const box = size === "lg" ? "h-24 w-24 text-3xl sm:h-32 sm:w-32" : size === "sm" ? "h-16 w-16 text-lg" : "h-20 w-20 text-xl";
  if (photo) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={photo} alt="" className={cn(box, "shrink-0 rounded-2xl bg-background object-cover", className)} loading="lazy" />;
  }
  const initials = name
    .replace(/^(prof\.?|dr\.?|ডা\.?|অধ্যাপক)\s+/gi, "")
    .replace(/^(dr\.?|ডা\.?)\s+/gi, "")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
  return (
    <span aria-hidden className={cn(box, "grid shrink-0 place-items-center rounded-2xl bg-primary-soft font-heading font-extrabold text-primary-ink", className)}>
      {initials || "Dr"}
    </span>
  );
}
