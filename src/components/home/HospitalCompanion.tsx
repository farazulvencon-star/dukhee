"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Clock, FileText, MessageCircle, Pill, Stethoscope, TestTube, Ticket, Route } from "lucide-react";
import Button from "../Button";

/*
 * Hospital companion — for elderly and village people who find hospitals hard.
 * Picture story: our companion walks with the patient through a hospital day
 * (ticket → tests → reports → doctor → medicine & home); each stop turns teal with a
 * tick when they reach it. Uses SVG <animateMotion> (12s loop) so the figures follow the
 * path at any size. With reduced motion the animation is left out and every stop shows done.
 */

const PATH = "M60 90 H360 C440 90 440 260 360 260 H110";
const DUR = "12s";

// where each stop sits, its share of the path, and the moment the walkers arrive
const stops = [
  { x: 60, y: 90, label: "Ticket & serial", icon: Ticket, at: 0 },
  { x: 210, y: 90, label: "Tests", icon: TestTube, at: 0.2 },
  { x: 360, y: 90, label: "Reports", icon: FileText, at: 0.4 },
  { x: 330, y: 260, label: "Show the doctor", icon: Stethoscope, at: 0.64 },
  { x: 110, y: 260, label: "Medicine & home", icon: Pill, at: 0.86 },
];
// walkers: wait at each stop, then move on (keyPoints = share of path length)
const KEY_TIMES = "0;0.08;0.2;0.28;0.4;0.48;0.64;0.72;0.86;1";
const KEY_POINTS = "0;0;0.1919;0.1919;0.3838;0.3838;0.7185;0.7185;1;1";

const help = [
  { icon: Ticket, text: "Get the ticket and serial" },
  { icon: Route, text: "Take you to every test and room" },
  { icon: FileText, text: "Collect all your reports" },
  { icon: Stethoscope, text: "Show the reports to the doctor" },
  { icon: MessageCircle, text: "Explain the doctor's advice simply" },
  { icon: Pill, text: "Help with medicines and going home" },
];

export default function HospitalCompanion() {
  return (
    <section id="hospital-companion" className="scroll-mt-40 bg-surface py-16 sm:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 lg:grid-cols-[1fr_1.1fr] lg:gap-14">
        <div>
          <p className="text-sm font-semibold text-primary-ink">Hospital companion</p>
          <h2 className="mt-2 text-[1.75rem] font-bold leading-tight sm:text-4xl">We stay with you at the hospital, all day</h2>
          <p className="mt-3 max-w-xl text-lg text-muted">
            For elderly people and anyone who finds hospitals hard. Our companion goes with you, does all the running around and
            explains everything in simple words.
          </p>

          <ul className="mt-7 grid gap-x-6 gap-y-3 sm:grid-cols-2">
            {help.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-3">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-primary-soft text-primary-ink">
                  <Icon className="h-5 w-5" aria-hidden />
                </span>
                <span className="font-medium leading-snug">{text}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
            <Button href="/hospital-companion" size="lg" className="rounded-full" icon={<ArrowRight />}>
              Book a companion
            </Button>
            <span className="inline-flex items-center gap-1.5 text-muted">
              <Clock className="h-4 w-4" aria-hidden /> Online booking is coming soon
            </span>
          </div>
        </div>

        <div className="mx-auto w-full max-w-[560px] rounded-[24px] border border-border bg-background p-3 sm:p-5">
          <HospitalDay />
        </div>
      </div>
    </section>
  );
}

function HospitalDay() {
  const [motion, setMotion] = useState(false);
  useEffect(() => {
    setMotion(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  return (
    <svg
      viewBox="0 0 470 330"
      className="h-auto w-full"
      role="img"
      aria-label="A Dukhee companion walks with an elderly patient from the ticket counter to tests, reports, the doctor, and home"
    >
      {/* the route through the hospital */}
      <path d={PATH} fill="none" className="stroke-border" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
      <path d={PATH} fill="none" className="stroke-surface" strokeWidth="2" strokeDasharray="2 10" strokeLinecap="round" />

      {stops.map(({ x, y, label, icon: Icon, at }, i) => (
        <g key={label}>
          <circle cx={x} cy={y} r="27" className="fill-surface stroke-border" strokeWidth="3" />
          <Icon x={x - 12} y={y - 12} width={24} height={24} className="text-primary-ink" aria-hidden />
          {/* "done" layer: teal disc + tick, fades in when the walkers arrive */}
          <g opacity={motion ? 0 : 1}>
            <circle cx={x} cy={y} r="27" className="fill-primary" />
            <path d={`M${x - 9} ${y}l6 6 12-13`} fill="none" className="stroke-surface" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
            {motion && (
              <animate
                attributeName="opacity"
                dur={DUR}
                repeatCount="indefinite"
                keyTimes={`0;${Math.max(at + 0.03, 0.03)};${at + 0.06};0.97;1`}
                values="0;0;1;1;0"
              />
            )}
          </g>
          <text x={x} y={y + (i < 3 ? -40 : 48)} textAnchor="middle" className="fill-text font-heading text-[15px] font-bold">
            {label}
          </text>
        </g>
      ))}

      {/* companion + elderly patient, walking hand in hand along the route */}
      <g>
        <g transform="translate(0 -18) scale(1.35)">
          <Walkers />
        </g>
        {motion ? (
          <animateMotion dur={DUR} repeatCount="indefinite" path={PATH} keyTimes={KEY_TIMES} keyPoints={KEY_POINTS} calcMode="linear" />
        ) : (
          <animateMotion dur="0.01s" fill="freeze" path={PATH} keyTimes="0;1" keyPoints="1;1" calcMode="linear" />
        )}
      </g>
    </svg>
  );
}

// Two small figures drawn around (0,0) = the point on the path; they stand on it
function Walkers() {
  return (
    <g>
      {/* soft shadow */}
      <ellipse cx="0" cy="14" rx="26" ry="4" className="fill-text/10" />
      {/* elderly patient (left): grey hair, cane */}
      <g transform="translate(-11 0)">
        <path d="M-16 -6 L-19 13" className="stroke-text" strokeWidth="2.5" strokeLinecap="round" />
        <rect x="-5" y="-4" width="4" height="17" rx="2" className="fill-text" />
        <rect x="1" y="-4" width="4" height="17" rx="2" className="fill-text" />
        <rect x="-8" y="-27" width="16" height="25" rx="6" className="fill-border" />
        <path d="M-7 -20 L-16 -7" className="stroke-border" strokeWidth="5" strokeLinecap="round" />
        <circle cx="0" cy="-34" r="7.5" style={{ fill: "var(--avatar-skin-2)" }} />
        <path d="M-7.5 -36c0-5 3.5-8 7.5-8s7.5 3 7.5 8c-2-2.5-4.5-3.5-7.5-3.5s-5.5 1-7.5 3.5z" className="fill-muted/60" />
      </g>
      {/* hands joined */}
      <path d="M-4 -18 L4 -16" className="stroke-primary" strokeWidth="4" strokeLinecap="round" />
      {/* companion (right): teal uniform with ID badge */}
      <g transform="translate(12 0)">
        <rect x="-5" y="-4" width="4" height="17" rx="2" className="fill-text" />
        <rect x="1" y="-4" width="4" height="17" rx="2" className="fill-text" />
        <rect x="-8" y="-29" width="16" height="27" rx="6" className="fill-primary" />
        <rect x="1" y="-24" width="5" height="6" rx="1" className="fill-surface" />
        <circle cx="0" cy="-36" r="7.5" style={{ fill: "var(--avatar-skin-1)" }} />
        <path d="M-7.5 -37c0-5 3.5-8.5 7.5-8.5s7.5 3.5 7.5 8.5c-2-2.5-4.5-3.5-7.5-3.5s-5.5 1-7.5 3.5z" style={{ fill: "var(--avatar-hair)" }} />
      </g>
    </g>
  );
}
