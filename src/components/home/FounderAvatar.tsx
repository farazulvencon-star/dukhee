// Drawn (illustrated) people for the founders' section — clearly not photos of real
// people. Replace with real photos (`photo` in FounderWords) when the owners send them.
type Variant = 0 | 1 | 2;

const skin = (v: Variant) => (v === 1 ? "var(--avatar-skin-2)" : "var(--avatar-skin-1)");
const hair = "var(--avatar-hair)";

export default function FounderAvatar({ variant = 0 }: { variant?: Variant }) {
  return (
    <svg viewBox="0 0 96 96" className="h-full w-full" aria-hidden>
      <rect width="96" height="96" className="fill-primary-soft" />
      {/* shoulders / shirt */}
      <path d="M14 96c2-18 16-27 34-27s32 9 34 27z" className={variant === 2 ? "fill-primary-ink" : "fill-primary"} />
      {variant === 1 && <path d="M30 72c6 10 30 10 36 0l4 2c-6 14-38 14-44 0z" className="fill-surface" opacity=".9" />}
      {/* neck */}
      <path d="M41 58h14v12c-4 3-10 3-14 0z" style={{ fill: skin(variant) }} />
      {/* head */}
      <ellipse cx="48" cy="44" rx="15" ry="17" style={{ fill: skin(variant) }} />
      {/* hair */}
      {variant === 0 && <path d="M33 42c-2-14 8-22 16-22 9 0 17 6 15 21-3-6-8-9-14-9-7 0-13 3-17 10z" style={{ fill: hair }} />}
      {variant === 1 && (
        <path d="M30 46c-2-17 8-27 18-27s20 10 18 27c3 8 2 16-2 22-1-10-1-18-4-24-4-4-8-8-12-12-4 4-9 8-13 12-3 6-3 14-4 24-4-6-5-14-1-22z" style={{ fill: hair }} />
      )}
      {variant === 2 && (
        <>
          <path d="M33 41c-1-13 7-20 15-20s17 6 15 20c-2-5-6-7-15-7s-13 2-15 7z" style={{ fill: hair }} />
          <path d="M34 48c1 12 7 18 14 18s13-6 14-18c-3 6-6 8-14 8s-11-2-14-8z" style={{ fill: hair }} opacity=".85" />
        </>
      )}
      {/* face */}
      <circle cx="42" cy="46" r="1.8" style={{ fill: hair }} />
      <circle cx="54" cy="46" r="1.8" style={{ fill: hair }} />
      <path d="M43 53c3 2.5 7 2.5 10 0" fill="none" stroke={hair} strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}
