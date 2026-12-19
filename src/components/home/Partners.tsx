import { ArrowRight, Handshake } from "lucide-react";
import HealthIcon, { type HealthIconName } from "../icons/HealthIcon";
import Button from "../Button";

/*
 * "Brands that work with us" — columns of tiles that scroll up and down on their own
 * (keyframes "br-*" in globals.css; still for reduced motion).
 *
 * No partner has signed yet, so we must not show anyone's logo as a partner (that would be
 * a false claim). Until then the tiles show the kinds of partners we are inviting.
 * When a real partner joins, add it to `partners` (logo in public/partners/) — its logo
 * tile then takes the place of a "kind" tile in the columns.
 */

type Partner = { name: string; logo: string; kind: string };
export const partners: Partner[] = [
  // { name: "Example Hospital", logo: "/partners/example.png", kind: "Hospital" },
];

type Kind = { icon: HealthIconName; label: string };
const kinds: Kind[] = [
  { icon: "hospital", label: "Hospitals" },
  { icon: "microscope", label: "Diagnostic labs" },
  { icon: "clinic", label: "Clinics" },
  { icon: "pills", label: "Pharmacies" },
  { icon: "ambulance", label: "Ambulance services" },
  { icon: "nurse", label: "Nursing agencies" },
  { icon: "bloodDrop", label: "Blood banks" },
  { icon: "mobileClinic", label: "Medical camps" },
  { icon: "family", label: "NGOs & foundations" },
  { icon: "doctor", label: "Doctors' chambers" },
  { icon: "healthCard", label: "Health companies" },
  { icon: "elderly", label: "Elder care homes" },
];

type Tile = { type: "partner"; p: Partner } | { type: "kind"; k: Kind };

function columns(n: number): Tile[][] {
  const tiles: Tile[] = [
    ...partners.map((p) => ({ type: "partner", p }) as Tile),
    ...kinds.map((k) => ({ type: "kind", k }) as Tile),
  ];
  const cols: Tile[][] = Array.from({ length: n }, () => []);
  tiles.forEach((t, i) => cols[i % n].push(t));
  return cols;
}


export default function Partners() {
  return (
    <section id="partners" className="scroll-mt-40 border-t border-border bg-surface py-16 sm:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 lg:grid-cols-[1fr_1.15fr] lg:gap-14">
        <div>
          <p className="mb-2 flex items-center gap-2 text-sm font-semibold text-primary-ink">
            <Handshake className="h-4 w-4" aria-hidden /> Partners
          </p>
          <h2 className="text-[1.75rem] font-bold leading-tight sm:text-4xl">Brands that work with Dukhee</h2>
          <p className="mt-4 text-lg text-muted">
            We are bringing hospitals, labs, pharmacies, ambulance services and health groups together in one
            place — so patients find trusted care faster.
          </p>
          <div className="mt-6 rounded-card border border-border bg-background p-4 text-base">
            {partners.length === 0 ? (
              <>
                <span className="font-semibold">Our first partners are joining now.</span>{" "}
                <span className="text-muted">Their logos will show here as soon as they sign up. Your brand could be one of them.</span>
              </>
            ) : (
              <span className="text-muted">Every partner here works with us on real patient care.</span>
            )}
          </div>
          <div className="mt-7">
            <Button href="/join" size="lg" className="rounded-full" icon={<ArrowRight />}>
              Become a partner
            </Button>
          </div>
        </div>

        <div aria-label="Kinds of partners" role="list">
          {/* 2 columns on phones, 3 from sm — each layout holds every tile */}
          <Columns n={2} className="grid grid-cols-2 sm:hidden" />
          <Columns n={3} className="hidden grid-cols-3 sm:grid" />
        </div>
      </div>
    </section>
  );
}

function Columns({ n, className }: { n: number; className: string }) {
  return (
    <div className={`br-mask relative h-[400px] gap-3 overflow-hidden sm:h-[460px] ${className}`}>
      {columns(n).map((col, c) => (
        <div key={c}>
          {/* the list twice, moved by half its height, so the loop has no seam */}
          <div className={c % 2 === 1 ? "br-col br-col-down" : "br-col"} style={{ animationDuration: `${26 + c * 6}s` }}>
            {[0, 1].map((copy) => (
              <div key={copy} className="flex flex-col gap-3 pb-3" aria-hidden={copy === 1 || undefined}>
                {col.map((t) => (
                  <TileCard key={t.type === "kind" ? t.k.label : t.p.name} t={t} />
                ))}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function TileCard({ t }: { t: Tile }) {
  if (t.type === "partner") {
    return (
      <div role="listitem" className="flex h-32 flex-col items-center justify-center gap-2 rounded-card border border-border bg-surface p-4 text-center shadow-soft">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={t.p.logo} alt={t.p.name} className="max-h-14 max-w-full object-contain" loading="lazy" />
        <span className="text-sm text-muted">{t.p.kind}</span>
      </div>
    );
  }
  return (
    <div role="listitem" className="flex h-32 flex-col items-center justify-center gap-2 rounded-card border border-dashed border-border bg-background p-4 text-center">
      <span className="grid h-12 w-12 place-items-center rounded-2xl bg-primary-soft text-primary-ink">
        <HealthIcon name={t.k.icon} className="h-7 w-7" />
      </span>
      <span className="font-heading text-base font-semibold leading-tight">{t.k.label}</span>
    </div>
  );
}
