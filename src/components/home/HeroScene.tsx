import type { Lang } from "@/lib/i18n";

/*
 * Hero background: a hand-drawn line-art street that plays the user's storyboard (2026-12-26) as a
 * 40-second loop — like a video, but drawn in code so it is light, sharp and in both languages.
 *  01 an old man comes to the hospital: "No bed"      02 emergency: "Busy now, come later"
 *  03 diagnostic centre: "Long wait"                  04 registration: "Pay first"
 *  05 pharmacy: "Out of stock" (the man behind the counter shows his palm)
 *  06 he walks on slowly, dusk falls                  07 he sits on the bench, head in his hands
 *  08 a Dukhee helper (the only colour, teal) walks up: "We're here"
 *  09 "Don't worry, come with me"                     10 they walk on together and fade — back to 01
 * The timeline lives in ROUTE/SCENES below; the CSS keyframes are generated from it (<style> in the SVG).
 * Reduced motion = one still frame (scene 08). On phones the "camera" pans to follow the old man.
 * Colours come only from theme tokens (stroke-muted, fill-surface, stroke-primary, fill-emergency …).
 */
const T = {
  en: {
    label: "Drawing: an old man goes from hospital to emergency, diagnostic centre, registration and pharmacy, and is turned away everywhere. He sits alone on a bench until a Dukhee helper comes, comforts him and walks on with him.",
    hosp: "HOSPITAL", nobed: "NO BED", emer: "EMERGENCY", busy: "Busy now, come later", diag: "DIAGNOSTIC", wait1: "LONG", wait2: "WAIT",
    reg: "REGISTRATION", pay: "PAY FIRST", pharm: "PHARMACY", stock1: "NO", stock2: "STOCK", here: "We're here", come: "Don't worry, come", bw: 190, hw: 130, cw: 184,
  },
  bn: {
    label: "ছবি: একজন বৃদ্ধ হাসপাতাল, জরুরি বিভাগ, ডায়াগনস্টিক, রেজিস্ট্রেশন আর ওষুধের দোকানে যান — সব জায়গায় ফিরে আসেন। একা বেঞ্চে বসে থাকেন, তখন দূঃখির একজন সহকারী এসে ভরসা দেন আর তাঁকে সাথে নিয়ে যান।",
    hosp: "হাসপাতাল", nobed: "বেড নেই", emer: "জরুরি বিভাগ", busy: "এখন ব্যস্ত, পরে আসুন", diag: "ডায়াগনস্টিক", wait1: "অনেক", wait2: "দেরি হবে",
    reg: "রেজিস্ট্রেশন", pay: "আগে টাকা জমা দিন", pharm: "ওষুধের দোকান", stock1: "ওষুধ", stock2: "নেই", here: "আমরা আছি", come: "চিন্তা নেই, চলুন", bw: 196, hw: 124, cw: 168,
  },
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


// ---- People, drawn with real body proportions (head ≈ 1/7.5 of the height), facing right.
const SKIN = "fill-surface stroke-muted/70";
const CLOTH = "fill-surface stroke-muted/70";
const HAIR = "fill-muted/45 stroke-muted/70";
const FOLD = "stroke-muted/35";

const SHOE = "fill-muted/25 stroke-muted/70";

// The old man walking: bent a little, white hair at the sides, beard, panjabi, a gamchha on the
// shoulder, a bag in his hand. Legs swing from the hip (classes l1/l2 are animated).
function OldMan({ l1, l2 }: { l1: string; l2: string }) {
  const leg = (
    <>
      <path d="M-8 -68H8L6 -7H-5Z" className={CLOTH} />
      <path d="M-5 -7H8C13 -6 14 -1 11 0H-6Z" className={SHOE} />
    </>
  );
  return (
    <g transform="translate(0 580)">
      <g opacity={0.75}><g className={l1}>{leg}</g></g>
      <g className={l2}>{leg}</g>
      {/* panjabi, back rounded */}
      <path d="M-8 -132C-17 -116 -16 -90 -14 -58L24 -58C24 -86 22 -110 16 -132C10 -137 -2 -137 -8 -132Z" className={CLOTH} />
      <path d="M2 -120V-62M-8 -70H22" className={FOLD} />
      {/* neck and head */}
      <path d="M4 -134L7 -142L15 -141L13 -133Z" className={SKIN} />
      <ellipse cx={14} cy={-152} rx={10.5} ry={12.5} className={SKIN} />
      <path d="M24 -155l4 6l-4 1" className="stroke-muted/70" strokeWidth={1.8} />
      <path d="M5 -158c-3 4 -3 9 -1 13M8 -162c-3 3 -4 7 -3 10" className="stroke-muted/60" strokeWidth={1.6} />
      <ellipse cx={9} cy={-151} rx={2.4} ry={3.6} className={SKIN} strokeWidth={1.4} />
      <path d="M17 -155q2.5 1.5 5 0" className="stroke-muted/70" strokeWidth={1.6} />
      <path d="M15 -144c2 6 8 7 12 2c-1 -2 -3 -3 -5 -2" className="fill-surface stroke-muted/60" strokeWidth={1.6} />
      {/* gamchha over the shoulder */}
      <path d="M-8 -132C0 -138 12 -139 17 -132L14 -98L7 -98L9 -126C3 -128 -3 -128 -9 -124Z" className={CLOTH} />
      <path d="M8 -106h7M8 -112h7" className={FOLD} />
      {/* arm and the bag */}
      <path d="M5 -128C7 -112 9 -98 10 -86L17 -86C17 -100 16 -116 15 -130Z" className={CLOTH} />
      <path d="M10 -86c0 -6 9 -6 9 0" className="stroke-muted/70" strokeWidth={1.6} />
      <path d="M7 -86H22L26 -58C26 -54 4 -54 4 -58Z" className={CLOTH} />
    </g>
  );
}

// The old man sitting bent forward on the bench, elbows on his knees, his face in his hands.
function OldManSitting({ x }: { x: number }) {
  const leg = "M-14 -100C6 -102 28 -101 44 -98C52 -97 54 -90 52 -84L50 -12C56 -10 64 -8 68 -6C72 -5 72 0 68 0L36 0L36 -8L36 -74C35 -80 32 -82 26 -82L-14 -82Z";
  const shoe = "M36 -12L50 -12C56 -10 64 -8 68 -6C72 -5 72 0 68 0L36 0Z";
  return (
    <g transform={`translate(${x} 580) scale(0.85)`}>
      <g transform="translate(-7 -2)" opacity={0.75}>
        <path d={leg} className={CLOTH} /><path d={shoe} className={SHOE} />
      </g>
      <path d={leg} className={CLOTH} /><path d={shoe} className={SHOE} />
      <path d="M-16 -82C-21 -112 -11 -140 10 -152C18 -157 28 -154 32 -146C34 -132 31 -112 27 -98L21 -86Z" className={CLOTH} />
      <path d="M-6 -120C-2 -110 2 -100 4 -88" className={FOLD} />
      <path d="M17 -151L22 -163L31 -160L29 -149Z" className={SKIN} />
      <path d="M20 -176C20 -190 38 -194 44 -182C47 -176 47 -172 48 -168L51 -163L47 -161C47 -158 45 -156 44 -154C40 -150 33 -152 28 -156C22 -160 20 -168 20 -176Z" className={SKIN} />
      <path d="M22 -180c-3 5 -3 10 0 14M26 -186c-3 3 -4 7 -3 10" className="stroke-muted/60" strokeWidth={1.6} />
      <ellipse cx={28} cy={-169} rx={3} ry={4} className={SKIN} strokeWidth={1.6} />
      {/* gamchha */}
      <path d="M-8 -138C2 -152 18 -156 28 -148L24 -122L17 -124L20 -142C10 -146 0 -142 -6 -132Z" className={CLOTH} />
      {/* arm: elbow on the knee, hand up to the face */}
      <path d="M14 -146C18 -128 28 -112 38 -100C42 -97 48 -99 48 -104L52 -154C52 -160 44 -161 43 -155L41 -114C36 -124 31 -136 28 -146Z" className={CLOTH} />
      <path d="M41 -156C39 -170 50 -175 55 -166C57 -160 55 -153 49 -152Z" className={SKIN} />
      {/* his bag on the bench */}
      <path d="M-48 -64H-30L-27 -80C-27 -84 -51 -84 -51 -80Z" transform="scale(1 -1) translate(0 160)" className={CLOTH} />
    </g>
  );
}

// Someone behind a counter: shoulders and head. `palm`: a raised hand, shown in scene 05.
function Clerk({ x, y, palm }: { x: number; y: number; palm?: string }) {
  return (
    <g>
      <path d={`M${x - 22} ${y}C${x - 22} ${y - 16} ${x - 14} ${y - 24} ${x} ${y - 24}C${x + 14} ${y - 24} ${x + 22} ${y - 16} ${x + 22} ${y}Z`} className={CLOTH} />
      <path d={`M${x - 4} ${y - 24}L${x - 4} ${y - 28}L${x + 4} ${y - 28}L${x + 4} ${y - 24}`} className={SKIN} />
      <ellipse cx={x} cy={y - 39} rx={10} ry={12} className={SKIN} />
      <path d={`M${x - 10} ${y - 41}C${x - 11} ${y - 56} ${x + 11} ${y - 56} ${x + 10} ${y - 41}C${x + 6} ${y - 47} ${x - 6} ${y - 47} ${x - 10} ${y - 41}Z`} className={HAIR} />
      <circle cx={x - 4} cy={y - 39} r={1.2} className="fill-muted stroke-muted" strokeWidth={0.6} />
      <circle cx={x + 4} cy={y - 39} r={1.2} className="fill-muted stroke-muted" strokeWidth={0.6} />
      <path d={`M${x - 3} ${y - 33}H${x + 3}`} className="stroke-muted/70" strokeWidth={1.4} />
      {palm && (
        <g className={palm}>
          <path d={`M${x + 14} ${y - 18}L${x + 24} ${y - 38}`} className="stroke-muted/70" strokeWidth={7} />
          <path d={`M${x + 14} ${y - 18}L${x + 24} ${y - 38}`} className="stroke-surface" strokeWidth={3} />
          <path d={`M${x + 18} ${y - 40}C${x + 17} ${y - 52} ${x + 21} ${y - 58} ${x + 25} ${y - 56}C${x + 29} ${y - 58} ${x + 33} ${y - 52} ${x + 32} ${y - 40}C${x + 31} ${y - 35} ${x + 19} ${y - 35} ${x + 18} ${y - 40}Z`} className={SKIN} />
        </g>
      )}
    </g>
  );
}

// A sign board on two legs, standing on the ground (one or two lines of text).
function Board({ x, y, w, lines, cls }: { x: number; y: number; w: number; lines: string[]; cls: string }) {
  const h = lines.length > 1 ? 56 : 34;
  return (
    <g className={cls}>
      <path d={`M${x + 10} ${y + h}l-5 ${580 - y - h}M${x + w - 10} ${y + h}l5 ${580 - y - h}`} className="stroke-muted/60" />
      <rect x={x} y={y} width={w} height={h} rx={3} className="fill-surface stroke-muted/70" />
      {lines.map((l, i) => (
        <text key={i} x={x + w / 2} y={y + (lines.length > 1 ? 24 + i * 22 : 23)} textAnchor="middle" className="fill-text" fontSize={17} fontWeight={700}>{l}</text>
      ))}
    </g>
  );
}

// A speech bubble whose tail points down to (tx, y + 36).
function Bubble({ x, y, w, tx, text, cls, teal }: { x: number; y: number; w: number; tx: number; text: string; cls: string; teal?: boolean }) {
  const c = teal ? "fill-primary-soft stroke-primary" : "fill-surface stroke-muted/70";
  return (
    <g className={cls}>
      <rect x={x} y={y} width={w} height={36} rx={18} className={c} />
      <path d={`M${tx - 8} ${y + 36}l${teal ? -6 : 4} 12l14-12`} className={c} />
      <path d={`M${tx - 7} ${y + 35}h13`} className={teal ? "stroke-primary-soft" : "stroke-surface"} strokeWidth={3} />
      <text x={x + w / 2} y={y + 24} textAnchor="middle" className={teal ? "fill-primary-ink" : "fill-text"} fontSize={17} fontWeight={700}>{text}</text>
    </g>
  );
}

// The Dukhee helper: walking up to them, one hand held out, phone in the other — the only colour.
// grey: the same walking figure in grey for the son (facing right, no ID card or phone).
function Helper({ x, grey, flip }: { x: number; grey?: boolean; flip?: boolean }) {
  const P = grey ? CLOTH : "fill-primary-soft stroke-primary";
  const PS = grey ? CLOTH : "fill-surface stroke-primary";
  const SHOE = grey ? "fill-muted/25 stroke-muted/70" : "fill-primary/30 stroke-primary";
  const LN = grey ? "stroke-muted/70" : "stroke-primary";
  return (
    <g transform={`translate(${x} 580) scale(${grey || flip ? -0.95 : 0.95} 0.95)`}>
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


// ---------- The timeline (seconds). The keyframes below are generated from it. ----------
const D = 40;
const pct = (t: number) => `${((Math.min(Math.max(t, 0), D) / D) * 100).toFixed(2)}%`;
type Frames = [number, string][];
const kf = (name: string, frames: Frames) =>
  `@keyframes ${name}{${[...frames].sort((a, b) => a[0] - b[0]).map(([t, c]) => `${pct(t)}{${c}}`).join("")}}`;

// Where the old man is: [time, x]. He walks where x changes and stands still where it does not.
const ROUTE: [number, number][] = [[0, -90], [2.6, 150], [4.6, 150], [6, 318], [8.6, 318], [10, 520], [12.2, 520], [16.2, 960], [18.6, 960], [20, 1166], [22.6, 1166], [25.6, 1418]];
// Scene 10: the helper and the old man walk off together.
const TOGETHER: [number, number][] = [[34.6, 1440], [40, 1780]];
// The helper walking in (offset from where he stands).
const ARRIVE: [number, number][] = [[27.8, 300], [30.2, 0]];

const show = (a: number, b: number, f = 0.4): Frames => [[0, "opacity:0"], [a, "opacity:0"], [a + f, "opacity:1"], [b - f, "opacity:1"], [b, "opacity:0"], [D, "opacity:0"]];
const pop = (a: number, b: number): Frames => {
  const s = (o: number, k: number) => `opacity:${o};transform:scale(${k})`;
  return [[0, s(0, 0.4)], [a, s(0, 0.4)], [a + 0.3, s(1, 1.08)], [a + 0.5, s(1, 1)], [b - 0.3, s(1, 1)], [b, s(0, 1)], [D, s(0, 1)]];
};
const wiggle = (t: number): Frames => [[0, "transform:none"], [t, "transform:none"], [t + 0.2, "transform:rotate(4deg)"], [t + 0.4, "transform:rotate(-3deg)"], [t + 0.6, "transform:rotate(2deg)"], [t + 0.8, "transform:none"], [D, "transform:none"]];
const move = (route: [number, number][]): Frames => [[0, `transform:translateX(${route[0][1]}px)`], ...route.map(([t, x]) => [t, `transform:translateX(${x}px)`] as [number, string]), [D, `transform:translateX(${route[route.length - 1][1]}px)`]];
// Leg swing and body bob for every walking stretch of a route.
function gait(route: [number, number][], step = 0.34, amp = 15) {
  const l1: Frames = [[0, "transform:none"], [D, "transform:none"]], l2: Frames = [...l1], bob: Frames = [...l1];
  for (let i = 0; i < route.length - 1; i++) {
    const [t0, x0] = route[i], [t1, x1] = route[i + 1];
    if (x0 === x1) continue;
    const n = Math.max(2, Math.round((t1 - t0) / step));
    for (let j = 0; j <= n; j++) {
      const t = t0 + ((t1 - t0) * j) / n, a = j === 0 || j === n ? 0 : j % 2 ? amp : -amp;
      l1.push([t, `transform:rotate(${a}deg)`]);
      l2.push([t, `transform:rotate(${-a}deg)`]);
      bob.push([t, "transform:none"]);
      if (j < n) bob.push([t + (t1 - t0) / n / 2, "transform:translateY(-3px)"]);
    }
  }
  return { l1, l2, bob };
}

function buildCss() {
  const w = gait(ROUTE), tg = gait(TOGETHER), ar = gait(ARRIVE);
  const LEG = "transform-box:fill-box;transform-origin:50% 0";
  const BOX = (o: string) => `transform-box:fill-box;transform-origin:${o}`;
  const parts: [string, Frames, string?][] = [
    ["hs-walker", show(0, 25.7)], ["hs-wmove", move(ROUTE)], ["hs-wleg1", w.l1, LEG], ["hs-wleg2", w.l2, LEG], ["hs-wbob", w.bob],
    ["hs-nobed", wiggle(2.9), BOX("50% 0")], ["hs-busy", pop(6.3, 8.7), BOX("40% 100%")], ["hs-wait", wiggle(10.4), BOX("50% 0")],
    ["hs-pay", wiggle(16.6), BOX("50% 0")], ["hs-palm", show(20.2, 22.8, 0.25)], ["hs-stock", wiggle(20.6), BOX("50% 0")],
    ["hs-sitter", show(25.5, 34.8)],
    ["hs-dusk", [[0, "opacity:0"], [22.6, "opacity:0"], [25.6, "opacity:0.09"], [29, "opacity:0.09"], [31, "opacity:0"], [D, "opacity:0"]]],
    ["hs-helper", show(27.8, 34.8, 0.3)], ["hs-hmove", move(ARRIVE)], ["hs-hbob", ar.bob],
    ["hs-bubble1", pop(30.4, 32.6), BOX("80% 100%")], ["hs-bubble2", pop(32.7, 34.8), BOX("80% 100%")],
    ["hs-together", show(34.4, 40, 0.6)], ["hs-tmove", move(TOGETHER)], ["hs-tleg1", tg.l1, LEG], ["hs-tleg2", tg.l2, LEG], ["hs-tbob", tg.bob],
  ];
  const anim = parts.map(([c, f, extra]) => `${kf(c + "-k", f)}.${c}{animation:${c}-k ${D}s linear infinite both;${extra ?? ""}}`).join("");
  // Phones: the drawing is wider than the screen, so the "camera" follows him (kept inside the drawing).
  const cam = [...ROUTE, [27, 1440], [34.6, 1440], [40, 1600]] as [number, number][];
  const camF: Frames = cam.map(([t, x]) => [t, `transform:translateX(clamp(calc(100vw - 100%),calc(50vw - ${(x / 16).toFixed(2)}%),0px))`]);
  return (
    ".hs-walker,.hs-busy,.hs-palm,.hs-bubble2,.hs-together,.hs-dusk{opacity:0}" +
    `@media (prefers-reduced-motion:no-preference){${anim}html.hero-past .hs-svg,html.hero-past .hs-svg *{animation-play-state:paused}}` +
    `@media (max-width:767.98px){.hs-svg{transform:translateX(calc(100vw - 100%))}@media (prefers-reduced-motion:no-preference){${kf("hs-cam", camF)}.hs-svg{animation:hs-cam ${D}s ease-in-out infinite both}}}`
  );
}
const CSS = buildCss();

export default function HeroScene({ lang, className }: { lang: Lang; className?: string }) {
  const t = T[lang];
  return (
    <svg
      viewBox="0 0 1600 600"
      role="img"
      aria-label={t.label}
      className={`hs-svg ${className ?? ""}`}
      fill="none"
      strokeWidth={2.4}
      strokeLinecap="round"
      strokeLinejoin="round"
      preserveAspectRatio="xMidYMax slice"
    >
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      {/* Sky: clouds and a faint city behind everything */}
      <g id="hs-back">
        <path d={cloud(330, 226, 0.8)} className={FAINT} />
        <path d={cloud(1180, 220, 0.85)} className={FAINT} />
        {[[480, 340, 110, 240], [620, 310, 80, 270], [840, 330, 100, 250], [990, 300, 120, 280], [1360, 330, 90, 250]].map(([x, y, w, h], i) => (
          <g key={i}>
            <rect x={x} y={y} width={w} height={h} className={FAINT} />
            <path d={`M${x + 18} ${y + 26}h${w - 36}M${x + 18} ${y + 62}h${w - 36}M${x + 18} ${y + 98}h${w - 36}`} className="stroke-border" />
          </g>
        ))}
      </g>

      {/* Ground */}
      <path d="M0 580H1600" className="stroke-muted/50" />
      <path d="M560 592h60M680 592h90M860 592h50M1180 592h80M1420 592h60" className="stroke-border" />

      {/* 01 Hospital — "No bed" */}
      <g id="hs-hospital">
        <rect x={30} y={300} width={260} height={280} className={LINE} />
        <rect x={20} y={286} width={280} height={16} rx={3} className={LINE} />
        <rect x={56} y={314} width={208} height={40} rx={6} className={LINE} />
        <path d="M80 334h20M90 324v20" className="stroke-muted" strokeWidth={3} />
        <text x={184} y={342} textAnchor="middle" className="fill-muted" fontSize={lang === "en" ? 20 : 22} fontWeight={700} letterSpacing={lang === "en" ? 2 : 0}>{t.hosp}</text>
        <Windows x={52} y={372} cols={4} rows={1} gapX={58} gapY={0} h={38} />
        <rect x={80} y={436} width={100} height={136} className={LINE} />
        <path d="M130 436v136M120 510v16M140 510v16" className="stroke-muted/60" />
        <rect x={66} y={572} width={128} height={8} className={LINE} />
        <Board x={194} y={468} w={84} lines={[t.nobed]} cls="hs-nobed" />
      </g>

      {/* 02 Emergency counter — "Busy now, come later" */}
      <g id="hs-emergency">
        <rect x={300} y={396} width={168} height={184} className={LINE} />
        <rect x={294} y={384} width={180} height={14} rx={3} className={LINE} />
        <rect x={312} y={404} width={144} height={34} rx={5} className="fill-surface stroke-emergency/60" />
        <text x={384} y={427} textAnchor="middle" className="fill-emergency" fontSize={lang === "en" ? 16 : 18} fontWeight={700} letterSpacing={lang === "en" ? 1.5 : 0}>{t.emer}</text>
        <rect x={350} y={452} width={100} height={62} className="fill-background stroke-muted/60" />
        <Clerk x={400} y={514} />
        <rect x={342} y={514} width={116} height={8} rx={2} className={LINE} />
      </g>

      {/* 03 Diagnostic centre — "Long wait" */}
      <g id="hs-diagnostic">
        <rect x={478} y={396} width={162} height={184} className={LINE} />
        <rect x={472} y={384} width={174} height={14} rx={3} className={LINE} />
        <rect x={490} y={404} width={138} height={34} rx={5} className={LINE} />
        <text x={559} y={427} textAnchor="middle" className="fill-muted" fontSize={lang === "en" ? 16 : 18} fontWeight={700} letterSpacing={lang === "en" ? 1.5 : 0}>{t.diag}</text>
        <rect x={494} y={452} width={44} height={44} rx={3} className={LINE} />
        <rect x={566} y={452} width={56} height={128} className={LINE} />
        <path d="M594 452v128" className="stroke-muted/40" />
        <Board x={566} y={472} w={84} lines={[t.wait1, t.wait2]} cls="hs-wait" />
      </g>

      {/* The street between: a tree, a parked rickshaw, a lamp post */}
      <path d="M720 580V476" className="stroke-muted/60" />
      <path d="M678 486c-22-6-24-40 2-46c-4-28 34-40 46-18c16-22 52-8 44 18c26 6 22 44-4 46z" className={LINE} />
      <path d={bush(650, 130)} className={LINE} />
      <g id="hs-rickshaw" transform="translate(70 0)">
        <circle cx={700} cy={545} r={34} className={LINE} />
        <circle cx={700} cy={545} r={4} className="fill-muted/60 stroke-muted/60" />
        <path d="M700 511v68M666 545h68M676 521l48 48M724 521l-48 48" className="stroke-muted/30" strokeWidth={1.6} />
        <circle cx={812} cy={556} r={24} className={LINE} />
        <path d="M700 545l60-30l52 41M760 515l-6-18h28M812 556l-8-56l16-6" className="stroke-muted/60" />
        <path d="M650 474c0-62 92-66 96 0z" className={LINE} />
        <rect x={656} y={474} width={84} height={36} rx={6} className={LINE} />
        <path d="M662 486h72" className="stroke-muted/40" />
      </g>
      <path d="M914 580V330c0-16 30-16 34 0" className="stroke-muted/60" />
      <path d="M936 330h24l-4 14h-16z" className={LINE} />

      {/* 04 Registration counter — "Pay first" */}
      <g id="hs-registration">
        <rect x={940} y={396} width={192} height={184} className={LINE} />
        <rect x={934} y={384} width={204} height={14} rx={3} className={LINE} />
        <rect x={954} y={404} width={164} height={34} rx={5} className={LINE} />
        <text x={1036} y={427} textAnchor="middle" className="fill-muted" fontSize={lang === "en" ? 15 : 18} fontWeight={700} letterSpacing={lang === "en" ? 1.2 : 0}>{t.reg}</text>
        <rect x={1000} y={452} width={110} height={62} className="fill-background stroke-muted/60" />
        <Clerk x={1055} y={514} />
        <rect x={992} y={514} width={126} height={8} rx={2} className={LINE} />
        <g className="hs-pay">
          <rect x={990} y={530} width={136} height={30} rx={3} className="fill-surface stroke-muted/70" />
          <text x={1058} y={551} textAnchor="middle" className="fill-text" fontSize={15} fontWeight={700}>{t.pay}</text>
        </g>
      </g>

      {/* 05 Pharmacy — "Out of stock" */}
      <g id="hs-pharmacy">
        <rect x={1150} y={340} width={200} height={240} className={LINE} />
        <rect x={1142} y={326} width={216} height={16} rx={3} className={LINE} />
        <rect x={1164} y={352} width={172} height={38} rx={6} className={LINE} />
        <path d="M1180 371h16M1188 363v16" className="stroke-muted" strokeWidth={3} />
        <text x={1266} y={378} textAnchor="middle" className="fill-muted" fontSize={lang === "en" ? 17 : 18} fontWeight={700} letterSpacing={lang === "en" ? 2 : 0}>{t.pharm}</text>
        <rect x={1188} y={414} width={144} height={100} className="fill-background stroke-muted/60" />
        <path d="M1188 446h144M1188 478h144" className="stroke-muted/40" />
        {[1196, 1214, 1290, 1306, 1236, 1310].map((bx, i) => (
          <rect key={i} x={bx} y={i < 4 ? 430 : 462} width={12} height={16} rx={1} className="fill-surface stroke-muted/40" strokeWidth={1.6} />
        ))}
        <Clerk x={1258} y={514} palm="hs-palm" />
        <rect x={1180} y={514} width={160} height={8} rx={2} className={LINE} />
        <Board x={lang === "en" ? 1270 : 1282} y={520} w={lang === "en" ? 98 : 74} lines={[t.stock1 + " " + t.stock2]} cls="hs-stock" />
      </g>

      {/* 06–07 The bench, and the old man sitting alone */}
      <g id="hs-bench">
        <rect x={1392} y={470} width={180} height={12} rx={4} className={LINE} />
        <path d="M1404 482v34M1560 482v34" className="stroke-muted/60" />
        <rect x={1384} y={516} width={196} height={13} rx={4} className={LINE} />
        <path d="M1398 529v51M1566 529v51" className="stroke-muted/60" />
      </g>
      <path d={bush(1500, 100)} className={FAINT} />
      <g className="hs-sitter"><OldManSitting x={1440} /></g>

      {/* 01–06 The old man walking from place to place */}
      <g className="hs-walker"><g className="hs-wmove"><g className="hs-wbob"><OldMan l1="hs-wleg1" l2="hs-wleg2" /></g></g></g>
      <Bubble x={302} y={334} w={t.bw} tx={406} text={t.busy} cls="hs-busy" />

      {/* Dusk while he sits alone; the helper is drawn after it, so he stays bright */}
      <rect className="hs-dusk fill-primary-ink" x={0} y={0} width={1600} height={600} stroke="none" />

      {/* 08–09 The Dukhee helper — the only colour — walks up: "We're here", "Don't worry, come" */}
      <g className="hs-helper"><g className="hs-hmove"><g className="hs-hbob"><Helper x={1550} /></g></g></g>
      <Bubble x={1572 - t.hw} y={330} w={t.hw} tx={1540} text={t.here} cls="hs-bubble1" teal />
      <Bubble x={1572 - t.cw} y={330} w={t.cw} tx={1540} text={t.come} cls="hs-bubble2" teal />

      {/* 10 They walk on together */}
      <g className="hs-together"><g className="hs-tmove">
        <g className="hs-tbob"><Helper x={-54} flip /></g>
        <OldMan l1="hs-tleg1" l2="hs-tleg2" />
      </g></g>
    </svg>
  );
}
