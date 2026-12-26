import type { Lang } from "@/lib/i18n";

/*
 * Hero background, drawn by hand in light grey line art (user, 2026-12-26: a light hero like
 * lemonade.com, telling how people run from hospital to hospital with no one beside them).
 * Left: a hospital with "No bed" taped on the door. Middle: the street, a rickshaw.
 * Right: a clinic with its gate shut; a son and his old mother wait alone on a bench —
 * and a Dukhee helper (the only colour, teal) walks up: "We're here".
 * Every colour comes from the theme tokens (stroke-muted, fill-surface, stroke-primary …).
 * Groups have ids (#hs-pair, #hs-helper …) so the next step can animate them.
 */
const T = {
  en: { label: "Drawing: a son and his old mother wait alone outside a closed clinic after a hospital had no bed, and a Dukhee helper comes to them.", hosp: "HOSPITAL", nobed: "NO BED", clinic: "CLINIC", closed: "CLOSED", here: "We're here", file: "Reports" },
  bn: { label: "ছবি: হাসপাতালে বেড নেই, ক্লিনিক বন্ধ — ছেলে আর বৃদ্ধ মা একা বেঞ্চে বসে আছেন, দূঃখির একজন সহকারী তাঁদের কাছে আসছেন।", hosp: "হাসপাতাল", nobed: "বেড নেই", clinic: "ক্লিনিক", closed: "বন্ধ", here: "আমরা আছি", file: "রিপোর্ট" },
};

const LINE = "fill-surface stroke-muted/60";
const FAINT = "fill-surface stroke-border";

function Windows({ x, y, cols, rows, gapX, gapY, w = 46, h = 42 }: { x: number; y: number; cols: number; rows: number; gapX: number; gapY: number; w?: number; h?: number }) {
  const out = [];
  for (let r = 0; r < rows; r++)
    for (let c = 0; c < cols; c++) {
      const wx = x + c * gapX, wy = y + r * gapY;
      out.push(
        <g key={`${r}-${c}`}>
          <rect x={wx} y={wy} width={w} height={h} rx={3} className={LINE} />
          <path d={`M${wx + w / 2} ${wy}V${wy + h}M${wx} ${wy + h / 2}H${wx + w}`} className="stroke-muted/40" />
        </g>,
      );
    }
  return <>{out}</>;
}

const cloud = (x: number, y: number, s = 1) =>
  `M${x} ${y}a${22 * s} ${22 * s} 0 0 1 ${40 * s} ${-12 * s}a${30 * s} ${30 * s} 0 0 1 ${56 * s} ${4 * s}a${20 * s} ${20 * s} 0 0 1 ${16 * s} ${28 * s}H${x}a${14 * s} ${14 * s} 0 0 1 0 ${-20 * s}z`;

const bush = (x: number, w: number) => `M${x} 580c0-26 22-34 36-24c6-22 40-24 48-2c18-10 ${w - 70} 4 ${w - 84} 26z`;

export default function HeroScene({ lang, className }: { lang: Lang; className?: string }) {
  const t = T[lang];
  return (
    <svg
      viewBox="0 0 1600 600"
      role="img"
      aria-label={t.label}
      className={className}
      fill="none"
      strokeWidth={2.4}
      strokeLinecap="round"
      strokeLinejoin="round"
      preserveAspectRatio="xMidYMax slice"
    >
      {/* Sky: clouds and a faint city behind everything */}
      <g id="hs-back">
        <path d={cloud(330, 226, 0.8)} className={FAINT} />
        <path d={cloud(1180, 220, 0.85)} className={FAINT} />
        {[[480, 360, 110, 220], [600, 320, 80, 260], [860, 340, 100, 240], [990, 370, 120, 210], [1130, 330, 90, 250]].map(([x, y, w, h], i) => (
          <g key={i}>
            <rect x={x} y={y} width={w} height={h} className={FAINT} />
            <path d={`M${x + 18} ${y + 26}h${w - 36}M${x + 18} ${y + 62}h${w - 36}M${x + 18} ${y + 98}h${w - 36}`} className="stroke-border" />
          </g>
        ))}
      </g>

      {/* Ground */}
      <path d="M0 580H1600" className="stroke-muted/50" />
      <path d="M560 592h60M680 592h90M860 592h50M940 592h80" className="stroke-border" />

      {/* Left: the hospital with "No bed" on the door (kept low so a short screen never cuts it) */}
      <g id="hs-hospital">
        <rect x={50} y={262} width={400} height={18} rx={3} className={LINE} />
        <rect x={60} y={280} width={380} height={300} className={LINE} />
        <rect x={120} y={296} width={260} height={46} rx={6} className={LINE} />
        <path d="M152 307v24M140 319h24" className="stroke-muted/60" strokeWidth={4} />
        <text x={262} y={328} textAnchor="middle" className="fill-muted" fontSize={24} fontWeight={700} letterSpacing={lang === "en" ? 3 : 0}>{t.hosp}</text>
        <Windows x={88} y={360} cols={2} rows={1} gapX={74} gapY={0} />
        <Windows x={290} y={360} cols={2} rows={1} gapX={74} gapY={0} />
        {/* glass doors */}
        <rect x={186} y={430} width={128} height={150} className={LINE} />
        <path d="M250 430v150M238 520v18M262 520v18" className="stroke-muted/60" />
        <rect x={170} y={572} width={160} height={8} className={LINE} />
        {/* paper taped on the door */}
        <g transform="rotate(-5 250 470)">
          <rect x={190} y={450} width={120} height={40} rx={3} className="fill-surface stroke-muted/70" />
          <text x={250} y={478} textAnchor="middle" className="fill-text" fontSize={21} fontWeight={700}>{t.nobed}</text>
          <path d="M186 448l14 6M300 454l14-6" className="stroke-muted/50" strokeWidth={6} />
        </g>
      </g>

      {/* Tree and bush beside the hospital */}
      <path d="M500 580V476" className="stroke-muted/60" />
      <path d="M458 486c-22-6-24-40 2-46c-4-28 34-40 46-18c16-22 52-8 44 18c26 6 22 44-4 46z" className={LINE} />
      <path d={bush(0, 120)} className={LINE} />
      <path d={bush(430, 130)} className={LINE} />

      {/* Middle: a rickshaw waiting on the street */}
      <g id="hs-rickshaw">
        <circle cx={700} cy={545} r={34} className={LINE} />
        <circle cx={700} cy={545} r={4} className="fill-muted/60 stroke-muted/60" />
        <path d="M700 511v68M666 545h68M676 521l48 48M724 521l-48 48" className="stroke-muted/30" strokeWidth={1.6} />
        <circle cx={812} cy={556} r={24} className={LINE} />
        <path d="M700 545l60-30l52 41M760 515l-6-18h28M812 556l-8-56l16-6" className="stroke-muted/60" />
        <path d="M650 474c0-62 92-66 96 0z" className={LINE} />
        <rect x={656} y={474} width={84} height={36} rx={6} className={LINE} />
        <path d="M662 486h72" className="stroke-muted/40" />
      </g>

      {/* Lamp post */}
      <path d="M940 580V330c0-16 30-16 34 0" className="stroke-muted/60" />
      <path d="M962 330h24l-4 14h-16z" className={LINE} />

      {/* Right: the bench, and the son and mother waiting alone */}
      <g id="hs-bench">
        <rect x={998} y={452} width={196} height={12} rx={4} className={LINE} />
        <path d="M1010 464v36M1182 464v36" className="stroke-muted/60" />
        <rect x={990} y={500} width={212} height={14} rx={4} className={LINE} />
        <path d="M1006 514v66M1186 514v66" className="stroke-muted/60" />
      </g>

      <g id="hs-pair">
        {/* Mother: sari with the end over her head, a walking stick */}
        <path d="M1024 578l2-78h58l4 78z" className={LINE} />
        <path d="M1030 446l-6 56h64l-6-56z" className={LINE} />
        <circle cx={1056} cy={424} r={13} className={LINE} />
        <path d="M1040 432c-6-34 38-38 32 0l8 24l-10-4" className="fill-surface stroke-muted/60" />
        <path d="M1040 432l-8 24l10-4" className="stroke-muted/60" />
        <path d="M1052 428q4 3 8 0" className="stroke-muted/60" strokeWidth={1.8} />
        <path d="M1034 520q26 10 50 0" className="stroke-muted/35" />
        <path d="M1082 454l14 30" className="stroke-muted/60" />
        <circle cx={1097} cy={488} r={5} className={LINE} />
        <path d="M1098 470l6 110" className="stroke-muted/70" strokeWidth={3} />
        <ellipse cx={1042} cy={580} rx={11} ry={4} className={LINE} />
        <ellipse cx={1070} cy={580} rx={11} ry={4} className={LINE} />

        {/* Son: head bowed, hands clasped between his knees */}
        <rect x={1116} y={500} width={22} height={76} rx={6} className={LINE} />
        <rect x={1142} y={500} width={22} height={76} rx={6} className={LINE} />
        <ellipse cx={1125} cy={579} rx={13} ry={4} className={LINE} />
        <ellipse cx={1156} cy={579} rx={13} ry={4} className={LINE} />
        <path d="M1114 448l-4 56h60l-4-56z" className={LINE} />
        <path d="M1128 448l12 10l12-10" className="stroke-muted/50" />
        <path d="M1116 456l12 50M1164 456l-12 50" className="stroke-muted/60" />
        <circle cx={1140} cy={508} r={7} className={LINE} />
        <circle cx={1140} cy={434} r={15} className={LINE} />
        <path d="M1126 428c0-16 28-18 28 0" className="stroke-muted/60" strokeWidth={4} />
        <path d="M1134 442q6-3 12 0" className="stroke-muted/60" strokeWidth={1.8} />

        {/* Report file left on the bench */}
        <rect x={1172} y={486} width={26} height={16} rx={2} className={LINE} />
        <path d="M1177 492h16" className="stroke-muted/40" strokeWidth={1.6} />
      </g>

      {/* The Dukhee helper — the only colour in the picture */}
      <g id="hs-helper">
        <rect x={1196} y={318} width={124} height={40} rx={20} className="fill-primary-soft stroke-primary" />
        <path d="M1236 358l-8 12l18-12" className="fill-primary-soft stroke-primary" />
        <text x={1258} y={344} textAnchor="middle" className="fill-primary-ink" fontSize={19} fontWeight={700}>{t.here}</text>
        <rect x={1240} y={490} width={18} height={86} rx={6} className="fill-surface stroke-primary" />
        <rect x={1262} y={490} width={18} height={86} rx={6} className="fill-surface stroke-primary" />
        <ellipse cx={1246} cy={579} rx={12} ry={4} className="fill-surface stroke-primary" />
        <ellipse cx={1274} cy={579} rx={12} ry={4} className="fill-surface stroke-primary" />
        <path d="M1236 412l-6 80h60l-6-80z" className="fill-primary-soft stroke-primary" />
        <path d="M1248 412l12 14l12-14" className="stroke-primary" />
        <path d="M1272 440c3-4 9-2 8 3c-1 4-8 8-8 8s-7-4-8-8c-1-5 5-7 8-3z" className="fill-primary stroke-primary" strokeWidth={1.4} />
        <circle cx={1260} cy={394} r={15} className="fill-surface stroke-primary" />
        <path d="M1246 388c2-16 26-18 28 0" className="stroke-primary" strokeWidth={4} />
        {/* one hand reaching out to them, the other with a phone */}
        <path d="M1238 420l-34 26" className="stroke-primary" />
        <circle cx={1200} cy={449} r={5} className="fill-surface stroke-primary" />
        <path d="M1284 420l10 42" className="stroke-primary" />
        <rect x={1288} y={460} width={14} height={22} rx={3} className="fill-primary-soft stroke-primary" />
      </g>

      {/* Far right: the clinic with its gate shut */}
      <g id="hs-clinic">
        <rect x={1336} y={284} width={252} height={296} className={LINE} />
        <rect x={1326} y={270} width={272} height={16} rx={3} className={LINE} />
        <rect x={1378} y={300} width={168} height={40} rx={6} className={LINE} />
        <text x={1462} y={328} textAnchor="middle" className="fill-muted" fontSize={22} fontWeight={700} letterSpacing={lang === "en" ? 3 : 0}>{t.clinic}</text>
        <Windows x={1364} y={358} cols={3} rows={1} gapX={74} gapY={0} h={38} />
        <rect x={1386} y={430} width={152} height={150} className={LINE} />
        <path d="M1398 430v150M1410 430v150M1422 430v150M1434 430v150M1446 430v150M1458 430v150M1470 430v150M1482 430v150M1494 430v150M1506 430v150M1518 430v150M1530 430v150" className="stroke-muted/35" strokeWidth={1.6} />
        <path d="M1386 470l152 60M1538 470l-152 60" className="stroke-muted/35" strokeWidth={1.6} />
        <path d="M1432 452l-8 22M1492 452l8 22" className="stroke-muted/60" />
        <rect x={1416} y={472} width={92} height={34} rx={4} className="fill-surface stroke-muted/70" />
        <text x={1462} y={496} textAnchor="middle" className="fill-text" fontSize={20} fontWeight={700}>{t.closed}</text>
      </g>
      <path d={bush(1520, 100)} className={LINE} />
    </svg>
  );
}
