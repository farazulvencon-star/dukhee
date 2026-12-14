"use client";

import { useState } from "react";
import { Play } from "lucide-react";
import Modal from "../Modal";

// Video section (layout the user picked from a reference site): a full-width video
// banner with the heading and a play button, then a dark band with a slowly sliding
// row of video cards (pauses on hover).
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
    <section id="videos" aria-label="Videos" className="overflow-hidden bg-text">
      {/* Full-width banner */}
      <div className="relative isolate h-[300px] sm:h-[400px]">
        {videoOk ? (
          <video
            className="absolute inset-0 -z-20 h-full w-full object-cover object-[center_12%]"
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
          <img src={feature.poster} alt="" className="absolute inset-0 -z-20 h-full w-full object-cover object-[center_12%]" />
        )}
        <div aria-hidden className="absolute inset-0 -z-10 bg-text/65" />

        <div className="mx-auto flex h-full max-w-6xl flex-col items-center px-4 pt-10 text-center sm:pt-14">
          <h2 className="text-[1.75rem] font-extrabold leading-tight text-surface sm:text-5xl">Watch how Dukhee works</h2>
          <div className="flex flex-1 items-center pb-6">
            <PlayControl video={feature} onPlay={setPlaying} big />
          </div>
        </div>
      </div>

      {/* Dark band with sliding video cards */}
      <div className="vs-marquee py-10 sm:py-14">
        <div className="vs-track flex w-max gap-5 sm:gap-12">
          {[...cards, ...cards].map((v, k) => (
            <div
              key={k}
              aria-hidden={k >= cards.length || undefined}
              className="group relative isolate aspect-[295/200] w-60 shrink-0 overflow-hidden rounded-[26px] bg-text sm:w-[295px]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={v.poster} alt="" loading="lazy" className="absolute inset-0 -z-20 h-full w-full object-cover transition duration-500 group-hover:scale-105" />
              <div aria-hidden className="absolute inset-0 -z-10 bg-text/30 transition group-hover:bg-text/45" />
              <div className="grid h-full place-items-center">
                <PlayControl video={v} onPlay={setPlaying} />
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
function PlayControl({ video, onPlay, big }: { video: Video; onPlay: (v: Video) => void; big?: boolean }) {
  const circle = (
    <span
      className={`relative grid place-items-center rounded-full shadow-lift transition duration-300 group-hover:scale-110 ${
        big ? "vs-pulse h-[70px] w-[70px] bg-primary text-surface" : "h-12 w-12 bg-surface text-text"
      }`}
    >
      <Play className={`${big ? "h-8 w-8" : "h-5 w-5"} translate-x-[2px] fill-current`} aria-hidden />
    </span>
  );
  const label = big ? "text-base font-semibold text-primary" : "text-sm font-semibold text-surface";

  if (video.youtube) {
    return (
      <button type="button" onClick={() => onPlay(video)} className="group flex flex-col items-center gap-2" aria-label={`Play video: ${video.title}`}>
        {circle}
        <span className={label}>Play this video</span>
      </button>
    );
  }
  return (
    <div className="group flex flex-col items-center gap-2" title={`${video.title} — coming soon`}>
      {circle}
      <span className={label}>Video coming soon</span>
    </div>
  );
}
