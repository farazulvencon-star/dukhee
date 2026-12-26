import type { Lang } from "@/lib/i18n";

/*
 * Hero background, drawn by hand in light grey line art (user, 2026-12-26: a light hero like
 * lemonade.com, telling how people run from hospital to hospital with no one beside them).
 * Left: a hospital with "No bed" taped on the door. Middle: the street, a rickshaw.
 * Right: a clinic with its gate shut; a son and his old mother wait alone on a bench —
 * and a Dukhee helper (the only colour, teal) walks up: "We're here".
 * Every colour comes from the theme tokens (stroke-muted, fill-surface, stroke-primary …).
 * The story moves in a 16-second loop (globals.css, .hs-*): they walk out of the hospital, sit on the
 * bench, dusk falls, the helper walks in and says "We're here". Still (reduced motion) = the last scene.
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


// ---- People, drawn with real body proportions (head ≈ 1/7.5 of the height). Each is drawn
// around its own origin: the ground under the hip (seated) or between the feet (standing).
const SKIN = "fill-surface stroke-muted/70";
const CLOTH = "fill-surface stroke-muted/70";
const HAIR = "fill-muted/45 stroke-muted/70";
const FOLD = "stroke-muted/35";

// Son: sits bent forward, elbows on his knees, hands clasped, head down — worn out.
function Son({ x }: { x: number }) {
  const leg = "M-14 -100C6 -102 28 -101 44 -98C52 -97 54 -90 52 -84L50 -12C56 -10 64 -8 68 -6C72 -5 72 0 68 0L36 0L36 -8L36 -74C35 -80 32 -82 26 -82L-14 -82Z";
  const shoe = "M36 -12L50 -12C56 -10 64 -8 68 -6C72 -5 72 0 68 0L36 0Z";
  return (
    <g transform={`translate(${x} 580) scale(0.8)`}>
      <g transform="translate(-7 -2)" opacity={0.75}>
        <path d={leg} className={CLOTH} /><path d={shoe} className="fill-muted/25 stroke-muted/70" />
      </g>
      <path d={leg} className={CLOTH} /><path d={shoe} className="fill-muted/25 stroke-muted/70" />
      <path d="M8 -92C20 -94 32 -94 42 -92" className={FOLD} />
      {/* shirt, back rounded forward */}
      <path d="M-16 -82C-21 -112 -11 -140 10 -152C18 -157 28 -154 32 -146C34 -132 31 -112 27 -98L21 -86Z" className={CLOTH} />
      <path d="M-6 -120C-2 -110 2 -100 4 -88" className={FOLD} />
      {/* neck and head, bowed */}
      <path d="M17 -151L22 -163L31 -160L29 -149Z" className={SKIN} />
      <path d="M20 -176C20 -190 38 -194 44 -182C47 -176 47 -172 48 -168L51 -163L47 -161C47 -158 45 -156 44 -154C40 -150 33 -152 28 -156C22 -160 20 -168 20 -176Z" className={SKIN} />
      <path d="M19 -175C18 -192 40 -197 46 -182C41 -186 32 -186 27 -180C24 -176 22 -172 21 -167Z" className={HAIR} />
      <ellipse cx={28} cy={-169} rx={3} ry={4} className={SKIN} strokeWidth={1.6} />
      <path d="M38 -172q3 2 6 0" className="stroke-muted/70" strokeWidth={1.6} />
      {/* arm resting on the thigh, hands together */}
      <path d="M14 -146C18 -130 26 -114 34 -104C38 -100 44 -101 46 -105L57 -118C60 -122 56 -127 52 -124L42 -114C36 -124 30 -136 28 -146Z" className={CLOTH} />
      <path d="M50 -127C56 -132 64 -128 62 -121C60 -116 55 -115 51 -118Z" className={SKIN} />
    </g>
  );
}

// Mother: older woman in a sari, the end over her head, glasses, both hands on her stick.
function Mother({ x }: { x: number }) {
  return (
    <g transform={`translate(${x} 580) scale(0.8)`}>
      {/* stick */}
      <path d="M57 -138L63 0" className="stroke-muted/70" strokeWidth={3.2} />
      <path d="M50 -138C50 -147 61 -148 58 -138" className="stroke-muted/70" strokeWidth={3.2} />
      {/* sari over the legs, falling to the ankles */}
      <path d="M-16 -100C4 -102 24 -100 40 -97C48 -95 51 -89 49 -80C50 -56 52 -28 56 -6L28 -4C30 -30 30 -58 28 -78L-16 -82Z" className={CLOTH} />
      <path d="M38 -78C40 -54 42 -30 44 -6M46 -72C47 -48 49 -28 51 -7" className={FOLD} />
      <path d="M40 -6C50 -7 60 -4 64 0L38 0Z" className={SKIN} />
      {/* upper body, a little bent */}
      <path d="M-16 -84C-20 -110 -16 -136 -2 -150C6 -156 18 -154 24 -146C28 -130 28 -112 26 -98L-16 -96Z" className={CLOTH} />
      <path d="M-4 -148C6 -126 14 -110 26 -100" className={FOLD} />
      <MotherHead />
      {/* arms forward, hands on the stick */}
      <path d="M4 -140C8 -124 16 -112 26 -108L47 -121C51 -124 49 -130 44 -128L28 -118C22 -124 18 -134 16 -142Z" className={CLOTH} />
      <path d="M44 -133C50 -137 57 -133 56 -127C55 -122 49 -121 45 -124Z" className={SKIN} />
    </g>
  );
}

// Her face, glasses and the sari end over her head (shared by the sitting and walking drawings).
function MotherHead() {
  return (
    <>
        {/* face */}
        <path d="M2 -166C2 -180 20 -184 26 -174C29 -170 29 -167 30 -164L33 -159L29 -157C29 -154 28 -152 26 -150C22 -146 15 -147 11 -151C5 -155 2 -160 2 -166Z" className={SKIN} />
        <circle cx={24} cy={-166} r={3.4} className="stroke-muted/70" strokeWidth={1.4} />
        <path d="M20.6 -166H14" className="stroke-muted/70" strokeWidth={1.4} />
        <path d="M24 -155q2 1 4 -1" className="stroke-muted/60" strokeWidth={1.4} />
        {/* the sari end, over her head and down her back */}
        <path d="M29 -176C24 -190 -2 -190 -6 -170C-10 -152 -16 -128 -20 -100L-13 -100C-9 -124 -3 -144 3 -156C1 -166 6 -176 14 -178C20 -179 25 -178 29 -176Z" className={CLOTH} />
        <path d="M-2 -160C-6 -140 -10 -122 -14 -104" className={FOLD} />
    </>
  );
}

// Walking, a little bent, sari to the ankles, stick in front (facing right).
function WalkingMother({ x }: { x: number }) {
  return (
    <g transform={`translate(${x} 580)`}>
      <path d="M40 -112L46 0" className="stroke-muted/70" strokeWidth={3.2} />
      <path d="M34 -112C34 -121 45 -122 42 -112" className="stroke-muted/70" strokeWidth={3.2} />
      <path d="M-16 -110C-22 -76 -24 -36 -24 -2L24 -2C22 -36 18 -76 12 -110Z" className={CLOTH} />
      <path d="M2 -100C2 -66 4 -34 6 -4M10 -96C11 -64 13 -34 15 -4" className={FOLD} />
      <path d="M10 -3C18 -4 26 -2 28 0L8 0Z" className={SKIN} />
      <path d="M-16 -108C-18 -126 -8 -142 6 -146C14 -147 20 -142 20 -134C20 -124 16 -116 12 -108Z" className={CLOTH} />
      <g transform="translate(0 12)"><MotherHead /></g>
      <path d="M4 -134C10 -122 20 -116 30 -114L38 -118C40 -121 37 -125 33 -123L28 -122C20 -124 14 -130 12 -138Z" className={CLOTH} />
      <path d="M32 -125C37 -128 43 -124 41 -119C40 -115 35 -115 33 -118Z" className={SKIN} />
    </g>
  );
}

// The Dukhee helper: walking up to them, one hand held out, phone in the other — the only colour.
// grey: the same walking figure in grey for the son (facing right, no ID card or phone).
function Helper({ x, grey }: { x: number; grey?: boolean }) {
  const P = grey ? CLOTH : "fill-primary-soft stroke-primary";
  const PS = grey ? CLOTH : "fill-surface stroke-primary";
  const SHOE = grey ? "fill-muted/25 stroke-muted/70" : "fill-primary/30 stroke-primary";
  const LN = grey ? "stroke-muted/70" : "stroke-primary";
  return (
    <g transform={`translate(${x} 580) scale(${grey ? -1.02 : 1.05} ${grey ? 1.02 : 1.05})`}>
      {/* back leg, then front leg stepping towards them */}
      <path d="M0 -94L16 -94C17 -64 18 -36 18 -9L6 -9C6 -36 3 -64 0 -94Z" className={PS} />
      <path d="M5 -10L18 -10C24 -8 28 -4 28 0L4 0Z" className={SHOE} />
      <path d="M-15 -94L4 -94C2 -64 -6 -34 -12 -9L-26 -9C-22 -36 -18 -66 -15 -94Z" className={PS} />
      <path d="M-26 -10L-12 -10C-12 -4 -12 0 -14 0L-36 0C-38 -4 -34 -8 -26 -10Z" className={SHOE} />
      {/* arm with the phone */}
      <path d="M20 -134C24 -120 26 -108 26 -100L20 -100C18 -110 16 -122 15 -134Z" className={PS} />
      {!grey && <rect x={19} y={-106} width={10} height={17} rx={2} className={P} />}
      {/* polo shirt */}
      <path d="M-22 -146C-18 -152 -8 -154 0 -154C10 -154 18 -152 22 -146L20 -118C19 -106 18 -98 18 -90L-16 -90C-16 -100 -18 -112 -20 -122Z" className={P} />
      <path d="M18 -149C24 -146 26 -140 26 -133L16 -131Z" className={P} />
      <path d="M-16 -97H18" className={grey ? FOLD : "stroke-primary/60"} />
      <path d="M-7 -153L0 -143L7 -153" className={LN} />
      {!grey && (
        <>
      {/* lanyard and ID card */}
          <path d="M-5 -151L2 -124L9 -151" className="stroke-primary/70" strokeWidth={1.6} />
          <rect x={-3} y={-126} width={11} height={14} rx={2} className="fill-surface stroke-primary" strokeWidth={1.8} />
          <path d="M12 -136c2-3 6-2 6 1.5c0 3-6 6-6 6s-6-3-6-6c0-3.5 4-4.5 6-1.5z" className="fill-primary stroke-primary" strokeWidth={1.2} />
        </>
      )}
      {/* head */}
      <path d="M-5 -154L-5 -162L5 -162L6 -154Z" className={PS} />
      <ellipse cx={-1} cy={-172} rx={10.5} ry={12.5} className={PS} />
      <path d="M-11.5 -173C-13 -188 10 -191 11 -175C7 -181 -3 -182 -11.5 -173Z" className="fill-text/70 stroke-text/70" />
      <ellipse cx={9} cy={-170} rx={2.4} ry={3.6} className={PS} strokeWidth={1.4} />
      <circle cx={-6} cy={-171} r={1.3} className={grey ? "fill-muted stroke-muted" : "fill-primary-ink stroke-primary-ink"} strokeWidth={0.6} />
      <circle cx={1.5} cy={-171} r={1.3} className={grey ? "fill-muted stroke-muted" : "fill-primary-ink stroke-primary-ink"} strokeWidth={0.6} />
      <path d={grey ? "M-6 -164H1" : "M-6 -165Q-2.5 -162.5 1 -165"} className={LN} strokeWidth={1.6} />
      {/* arm held out to them */}
      <path d="M-22 -136C-32 -132 -42 -128 -50 -126L-62 -128C-66 -127 -66 -121 -62 -120L-48 -118C-38 -120 -28 -124 -18 -128Z" className={PS} />
      <path d="M-24 -148C-30 -146 -36 -140 -37 -133L-26 -128C-24 -134 -21 -138 -17 -141Z" className={P} />
      <path d="M-62 -129C-70 -131 -75 -125 -71 -120L-61 -119Z" className={PS} />
    </g>
  );
}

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
        <rect x={186} y={408} width={128} height={172} className={LINE} />
        <path d="M250 408v172M238 516v18M262 516v18" className="stroke-muted/60" />
        <rect x={170} y={572} width={160} height={8} className={LINE} />
        {/* paper taped on the door */}
        <g className="hs-nobed"><g transform="rotate(-5 250 470)">
          <rect x={190} y={450} width={120} height={40} rx={3} className="fill-surface stroke-muted/70" />
          <text x={250} y={478} textAnchor="middle" className="fill-text" fontSize={21} fontWeight={700}>{t.nobed}</text>
          <path d="M186 448l14 6M300 454l14-6" className="stroke-muted/50" strokeWidth={6} />
        </g></g>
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

      {/* The walk: son and mother leave the hospital and go along the street (hidden when still) */}
      <g className="hs-walk" aria-hidden>
        <g className="hs-bob">
          <Helper x={318} grey />
          <WalkingMother x={372} />
        </g>
      </g>

      {/* Right: the bench, and the son and mother waiting alone */}
      <g id="hs-bench">
        <rect x={998} y={470} width={196} height={12} rx={4} className={LINE} />
        <path d="M1010 482v34M1182 482v34" className="stroke-muted/60" />
        <rect x={990} y={516} width={212} height={13} rx={4} className={LINE} />
        <path d="M1006 529v51M1186 529v51" className="stroke-muted/60" />
      </g>

      <g id="hs-pair" className="hs-pair">
        {/* Report file left on the bench */}
        <rect x={996} y={502} width={28} height={14} rx={2} className={LINE} />
        <path d="M1001 508h18" className="stroke-muted/40" strokeWidth={1.6} />
        <Mother x={1046} />
        <Son x={1112} />
      </g>

      {/* Far right: the clinic with its gate shut */}
      <g id="hs-clinic">
        <rect x={1336} y={284} width={252} height={296} className={LINE} />
        <rect x={1326} y={270} width={272} height={16} rx={3} className={LINE} />
        <rect x={1378} y={300} width={168} height={40} rx={6} className={LINE} />
        <text x={1462} y={328} textAnchor="middle" className="fill-muted" fontSize={22} fontWeight={700} letterSpacing={lang === "en" ? 3 : 0}>{t.clinic}</text>
        <Windows x={1364} y={352} cols={3} rows={1} gapX={74} gapY={0} h={32} />
        <rect x={1386} y={400} width={152} height={180} className={LINE} />
        <path d="M1398 400v180M1410 400v180M1422 400v180M1434 400v180M1446 400v180M1458 400v180M1470 400v180M1482 400v180M1494 400v180M1506 400v180M1518 400v180M1530 400v180" className="stroke-muted/35" strokeWidth={1.6} />
        <path d="M1386 450l152 70M1538 450l-152 70" className="stroke-muted/35" strokeWidth={1.6} />
        <g className="hs-closed">
        <path d="M1432 446l-8 22M1492 446l8 22" className="stroke-muted/60" />
        <rect x={1416} y={466} width={92} height={34} rx={4} className="fill-surface stroke-muted/70" />
        <text x={1462} y={490} textAnchor="middle" className="fill-text" fontSize={20} fontWeight={700}>{t.closed}</text>
        </g>
      </g>
      <path d={bush(1520, 100)} className={LINE} />

      {/* Dusk falls while they wait; the helper is drawn after it, so he stays bright */}
      <rect className="hs-dusk fill-primary-ink" x={0} y={0} width={1600} height={600} stroke="none" />

      {/* The Dukhee helper — the only colour in the picture; walks in from the right */}
      <g id="hs-helper" className="hs-helper">
        <g className="hs-bubble">
          <rect x={1176} y={330} width={124} height={40} rx={20} className="fill-primary-soft stroke-primary" />
          <path d="M1216 370l-8 12l18-12" className="fill-primary-soft stroke-primary" />
          <text x={1238} y={356} textAnchor="middle" className="fill-primary-ink" fontSize={19} fontWeight={700}>{t.here}</text>
        </g>
        <g className="hs-helper-bob"><Helper x={1244} /></g>
      </g>
    </svg>
  );
}
