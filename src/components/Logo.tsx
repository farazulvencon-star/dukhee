import Link from "next/link";

export default function Logo({ inverted }: { inverted?: boolean }) {
  return (
    <Link href="/" className="flex min-h-11 items-center gap-2" aria-label="দূঃখি — হোম">
      <span aria-hidden className={inverted ? "grid h-9 w-9 place-items-center rounded-card bg-surface font-heading text-lg font-bold text-primary" : "grid h-9 w-9 place-items-center rounded-card bg-primary font-heading text-lg font-bold text-surface"}>দূ</span>
      <span className={inverted ? "font-heading text-2xl font-bold text-surface" : "font-heading text-2xl font-bold text-primary"}>দূঃখি</span>
    </Link>
  );
}
