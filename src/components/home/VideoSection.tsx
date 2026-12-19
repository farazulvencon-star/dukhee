"use client";

import { useEffect, useRef, useState } from "react";
import { Play, X } from "lucide-react";
import { num, type Lang } from "@/lib/i18n";

// Video section (layout the user picked from a reference site): a full-width video
// banner with the heading and a play button, then a gap-free, slowly sliding row of
// video cards (pauses on hover). The cards play short muted previews while on screen
// and pop in one by one, so they read as videos. Any play button opens a pop-up player.
// Footage: Mixkit stock (free licence: #6562, #4915, #4766, #4711, #5550, #5959) —
// shown as sample clips and labelled so in the player. When Dukhee's own video is on
// YouTube, put its id in `youtube` and the pop-up plays that instead.
type Video = { title: string; bn: string; poster: string; src: string; length: string; youtube?: string };

const feature: Video = { title: "Dukhee in 2 minutes", bn: "২ মিনিটে দূঃখি", poster: "/videos/feature.jpg", src: "/videos/feature.mp4", length: "0:10" };

const cards: Video[] = [
  { title: "How to find a doctor", bn: "কীভাবে ডাক্তার খুঁজবেন", poster: "/videos/find-doctor.jpg", src: "/videos/find-doctor.mp4", length: "0:08" },
  { title: "How to book a serial", bn: "কীভাবে সিরিয়াল দেবেন", poster: "/videos/book-serial.jpg", src: "/videos/book-serial.mp4", length: "0:08" },
  { title: "Finding blood donors", bn: "রক্তদাতা খোঁজা", poster: "/videos/blood-donors.jpg", src: "/videos/blood-donors.mp4", length: "0:08" },
  { title: "About the Health Card", bn: "হেলথ কার্ড কী", poster: "/videos/health-card.jpg", src: "/videos/health-card.mp4", length: "0:08" },
  { title: "Talking to your doctor", bn: "ডাক্তারের সাথে কথা বলা", poster: "/videos/doctor-visit.jpg", src: "/videos/doctor-visit.mp4", length: "0:08" },
  { title: "A regular check-up", bn: "নিয়মিত চেকআপ", poster: "/videos/checkup.jpg", src: "/videos/checkup.mp4", length: "0:07" },
];

const T = {
  en: { label: "Videos", heading: "Watch how Dukhee works", play: "Play this video", playAria: "Play video: ", close: "Close video", sample: "Sample clip · Dukhee's own video is coming soon" },
  bn: { label: "ভিডিও", heading: "দেখুন দূঃখি কীভাবে কাজ করে", play: "ভিডিওটি দেখুন", playAria: "ভিডিও চালান: ", close: "ভিডিও বন্ধ করুন", sample: "নমুনা ভিডিও · দূঃখির নিজের ভিডিও শীঘ্রই আসছে" },
};
type Tx = (typeof T)["en"];
const titleOf = (v: Video, lang: Lang) => (lang === "bn" ? v.bn : v.title);

export default function VideoSection({ lang }: { lang: Lang }) {
  const t = T[lang];
  const [playing, setPlaying] = useState<Video | null>(null);
  const [videoOk, setVideoOk] = useState(true);

  return (
    <section id="videos" aria-label={t.label} className="overflow-hidden bg-text">
      {/* Full-width banner */}
      <div className="relative isolate h-[240px] sm:h-[300px]">
        {videoOk ? (
          <video
            className="absolute inset-0 -z-20 h-full w-full object-cover object-[center_4%]"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster={feature.poster}
            aria-hidden
            onError={() => setVideoOk(false)}
          >
            <source src="/videos/feature.webm" type="video/webm" />
            <source src="/videos/feature.mp4" type="video/mp4" onError={() => setVideoOk(false)} />
          </video>
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={feature.poster} alt="" className="absolute inset-0 -z-20 h-full w-full object-cover object-[center_4%]" />
        )}
        <div aria-hidden className="absolute inset-0 -z-10 bg-text/65" />

        <div className="mx-auto flex h-full max-w-6xl flex-col items-center px-4 pt-7 text-center sm:pt-9">
          <h2 className="text-[1.75rem] font-extrabold leading-tight text-surface sm:text-5xl">{t.heading}</h2>
          <div className="flex flex-1 items-center pb-6">
            <button
              type="button"
              onClick={() => setPlaying(feature)}
              className="group flex flex-col items-center gap-2 rounded-full focus-visible:outline-offset-8"
              aria-label={t.playAria + titleOf(feature, lang)}
            >
              <span className="vs-pulse relative grid h-[70px] w-[70px] place-items-center rounded-full bg-primary text-surface shadow-lift transition duration-300 group-hover:scale-110">
                <Play className="h-8 w-8 translate-x-[2px] fill-current" aria-hidden />
              </span>
              <span className="text-base font-semibold text-primary">{t.play}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Gap-free sliding row of video cards */}
      <div className="vs-marquee">
        <div className="vs-track flex w-max">
          {[...cards, ...cards].map((v, k) => (
            <VideoCard key={k} t={t} lang={lang} video={v} index={k % cards.length} copy={k >= cards.length} onPlay={setPlaying} />
          ))}
        </div>
      </div>

      <VideoLightbox t={t} lang={lang} video={playing} onClose={() => setPlaying(null)} />
    </section>
  );
}

// One card: plays a muted preview only while it is on screen, with a duration badge
// and a running progress line so it clearly reads as a video. The whole card is a button.
function VideoCard({ t, lang, video, index, copy, onPlay }: { t: Tx; lang: Lang; video: Video; index: number; copy: boolean; onPlay: (v: Video) => void }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) el.play().catch(() => {});
        else el.pause();
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <button
      type="button"
      onClick={() => onPlay(video)}
      tabIndex={copy ? -1 : 0}
      aria-hidden={copy || undefined}
      aria-label={t.playAria + titleOf(video, lang)}
      style={{ ["--i" as string]: index }}
      className="vs-card group relative isolate aspect-[295/200] w-60 shrink-0 cursor-pointer overflow-hidden bg-text text-left sm:w-[295px]"
    >
      <video
        ref={ref}
        className="absolute inset-0 -z-20 h-full w-full object-cover transition duration-500 group-hover:scale-105"
        src={video.src}
        poster={video.poster}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden
      />
      <span aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-text/70 via-text/20 to-text/10 transition group-hover:bg-text/30" />

      <span className="grid h-full place-items-center">
        <span className="flex flex-col items-center gap-2">
          <span className="grid h-12 w-12 place-items-center rounded-full bg-surface text-text shadow-lift transition duration-300 group-hover:scale-110 group-hover:bg-primary group-hover:text-surface">
            <Play className="h-5 w-5 translate-x-[2px] fill-current" aria-hidden />
          </span>
          <span className="text-sm font-semibold text-surface">{t.play}</span>
        </span>
      </span>

      <span className="absolute bottom-3 right-3 rounded-md bg-text/80 px-1.5 py-0.5 text-xs font-semibold tabular-nums text-surface">{num(lang, video.length)}</span>
      {/* progress line that runs like a playing video */}
      <span aria-hidden className="absolute inset-x-0 bottom-0 h-1 bg-surface/25">
        <span className="vs-progress block h-full bg-primary" style={{ animationDuration: video.length === "0:07" ? "7.4s" : "8s" }} />
      </span>
    </button>
  );
}

// Borderless pop-up player: dark backdrop, just the video and a close button
// (native <dialog>: Esc closes, focus stays inside; a click outside the video closes).
function VideoLightbox({ t, lang, video, onClose }: { t: Tx; lang: Lang; video: Video | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (video && !d.open) d.showModal();
    if (!video && d.open) d.close();
  }, [video]);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => { if (e.target === ref.current) onClose(); }}
      aria-label={video ? titleOf(video, lang) : t.label}
      className="m-0 h-full max-h-none w-full max-w-none bg-transparent p-0 backdrop:bg-overlay/95 open:grid open:place-items-center"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label={t.close}
        className="fixed right-3 top-3 z-10 grid h-12 w-12 place-items-center rounded-full text-surface transition hover:bg-surface/15 sm:right-6 sm:top-6"
      >
        <X className="h-8 w-8" aria-hidden />
      </button>

      {video && (
        <div className="relative aspect-video w-[min(92vw,calc((100svh-7rem)*16/9),1100px)] overflow-hidden bg-text shadow-lift animate-fade-up">
          {video.youtube ? (
            <iframe
              className="h-full w-full"
              src={`https://www.youtube-nocookie.com/embed/${video.youtube}?autoplay=1&rel=0`}
              title={titleOf(video, lang)}
              allow="autoplay; encrypted-media; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <>
              <video key={video.src} className="h-full w-full object-cover" src={video.src} poster={video.poster} controls autoPlay playsInline />
              {/* Title in the corner, like a video player; says honestly that this is a sample */}
              <div className="pointer-events-none absolute inset-x-0 top-0 bg-gradient-to-b from-text/80 to-transparent px-4 pb-10 pt-3 sm:px-6 sm:pt-5">
                <p className="text-base font-bold text-surface sm:text-xl">{titleOf(video, lang)}</p>
                <p className="text-xs text-surface sm:text-sm">{t.sample}</p>
              </div>
            </>
          )}
        </div>
      )}
    </dialog>
  );
}
