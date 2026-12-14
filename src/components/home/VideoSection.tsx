"use client";

import { useState } from "react";
import { Play } from "lucide-react";
import Modal from "../Modal";

// Full-width video band: one big edge-to-edge video with only a heading and a play
// button, then a strip of video cards that slides on its own (pauses on hover).
// Pictures are Mixkit stock footage (free licence: #6562, #4915, #4766, #4711, #5550,
// #5959). Dukhee's own videos aren't made yet, so the play buttons say "Coming soon".
// When a video is on YouTube, put its id in `youtube` and the button plays it in a pop-up.
type Video = { title: string; poster: string; youtube?: string };

const feature: Video = { title: "Dukhee in 2 minutes", poster: "/videos/feature.jpg" };

const cards: Video[] = [
  { title: "How to find a doctor", poster: "/videos/find-doctor.jpg" },
  { title: "How to book a serial", poster: "/videos/book-serial.jpg" },
  { title: "Finding blood donors", poster: "/videos/blood-donors.jpg" },
  { title: "About the Health Card", poster: "/videos/health-card.jpg" },
  { title: "Talking to your doctor", poster: "/videos/doctor-visit.jpg" },
  { title: "A regular check-up", poster: "/videos/checkup.jpg" },
];

export default function VideoSection() {
  const [playing, setPlaying] = useState<Video | null>(null);
  const [videoOk, setVideoOk] = useState(true);

  return (
    <section id="videos" aria-label="Videos" className="flex h-[calc(100svh-72px)] min-h-[460px] scroll-mt-0 flex-col overflow-hidden bg-surface sm:h-[calc(100svh-110px)] sm:min-h-[520px]">
      {/* Big edge-to-edge video */}
      <div className="relative isolate min-h-0 flex-1">
        <div className="vs-zoom absolute inset-0 -z-20">
          {videoOk ? (
            <video
              className="h-full w-full object-cover"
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
            <img src={feature.poster} alt="" className="h-full w-full object-cover" />
          )}
        </div>
        <div aria-hidden className="absolute inset-0 -z-10 bg-text/55" />

        <div className="mx-auto flex h-full max-w-6xl flex-col items-center justify-center px-4 py-8 text-center">
          <h2 className="text-3xl font-extrabold leading-tight text-surface sm:text-5xl">Watch how Dukhee works</h2>
          <PlayControl video={feature} onPlay={setPlaying} big className="mt-6 sm:mt-8" />
        </div>
      </div>

      {/* Sliding strip of video cards */}
      <div className="vs-marquee shrink-0 py-4 sm:py-5">
        <div className="vs-track flex w-max gap-4 sm:gap-6">
          {[...cards, ...cards].map((v, k) => (
            <div
              key={k}
              aria-hidden={k >= cards.length || undefined}
              className="group relative isolate aspect-[16/10] h-28 shrink-0 overflow-hidden rounded-[18px] shadow-soft sm:h-36 lg:h-40"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={v.poster} alt="" loading="lazy" className="absolute inset-0 -z-20 h-full w-full object-cover transition duration-500 group-hover:scale-105" />
              <div aria-hidden className="absolute inset-0 -z-10 bg-text/35 transition group-hover:bg-text/45" />
              <div className="grid h-full place-items-center">
                <PlayControl video={v} onPlay={setPlaying} tabbable={k < cards.length} />
              </div>
            </div>
          ))}
        </div>
      </div>

      <Modal open={!!playing} onClose={() => setPlaying(null)} title={playing?.title ?? ""}>
        {playing?.youtube && (
          <div className="aspect-video overflow-hidden rounded-btn bg-text">
            <iframe
              className="h-full w-full"
              src={`https://www.youtube-nocookie.com/embed/${playing.youtube}?autoplay=1&rel=0`}
              title={playing.title}
              allow="autoplay; encrypted-media; picture-in-picture"
              allowFullScreen
            />
          </div>
        )}
      </Modal>
    </section>
  );
}

// A real button once the video exists; until then the same look with "Coming soon"
function PlayControl({ video, onPlay, big, className = "", tabbable = true }: {
  video: Video; onPlay: (v: Video) => void; big?: boolean; className?: string; tabbable?: boolean;
}) {
  const circle = (
    <span
      className={`relative grid place-items-center rounded-full shadow-lift transition duration-300 group-hover:scale-110 ${
        big ? "vs-pulse h-20 w-20 bg-primary text-surface sm:h-24 sm:w-24" : "h-11 w-11 bg-surface text-text sm:h-12 sm:w-12"
      }`}
    >
      <Play className={`${big ? "h-9 w-9 sm:h-10 sm:w-10" : "h-5 w-5"} translate-x-[2px] fill-current`} aria-hidden />
    </span>
  );
  const label = `font-semibold text-surface ${big ? "text-sm" : "text-xs sm:text-sm"}`;

  if (video.youtube) {
    return (
      <button
        type="button"
        tabIndex={tabbable ? 0 : -1}
        onClick={() => onPlay(video)}
        className={`group flex flex-col items-center gap-2 ${className}`}
        aria-label={`Play video: ${video.title}`}
      >
        {circle}
        <span className={label}>Play this video</span>
      </button>
    );
  }
  return (
    <div className={`group flex flex-col items-center gap-2 ${className}`} title={`${video.title} — coming soon`}>
      {circle}
      <span className={label}>Video coming soon</span>
    </div>
  );
}
