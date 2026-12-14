"use client";

import { useState } from "react";
import { Clock, Play } from "lucide-react";
import SectionTitle from "../SectionTitle";
import Modal from "../Modal";

// "Watch how Dukhee works" — one big video plus a row of short guides.
// Backgrounds and posters are Mixkit stock footage (free licence: #6562, #4915, #4766,
// #4711, #5550), used only as pictures. Dukhee's own videos aren't made yet, so every
// item says "Coming soon". When a video is ready on YouTube, put its id in `youtube`
// and the play button starts working (opens a player in a pop-up).
type Video = { title: string; text: string; poster: string; youtube?: string };

const feature: Video = {
  title: "Dukhee in 2 minutes",
  text: "How we bring verified doctors, blood donors and the Health Card to every village.",
  poster: "/videos/feature.jpg",
};

const guides: Video[] = [
  { title: "How to find a doctor", text: "Search by specialty or symptom", poster: "/videos/find-doctor.jpg" },
  { title: "How to book a serial", text: "Pick a day and time from home", poster: "/videos/book-serial.jpg" },
  { title: "Finding blood donors", text: "By blood group and district", poster: "/videos/blood-donors.jpg" },
  { title: "About the Health Card", text: "Lower costs for those in need", poster: "/videos/health-card.jpg" },
];

export default function VideoSection() {
  const [playing, setPlaying] = useState<Video | null>(null);
  const [videoOk, setVideoOk] = useState(true);

  return (
    <section id="videos" className="bg-surface py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4">
        <SectionTitle eyebrow="Videos" title="Watch how Dukhee works" subtitle="Short, simple videos — so anyone can learn to use Dukhee." />

        {/* Big feature video */}
        <div className="relative isolate overflow-hidden rounded-[28px] shadow-lift">
          {videoOk ? (
            <video
              className="absolute inset-0 -z-20 h-full w-full object-cover"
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
            <img src={feature.poster} alt="" className="absolute inset-0 -z-20 h-full w-full object-cover" />
          )}
          <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-text/85 via-text/45 to-text/25" />

          <div className="flex min-h-[340px] flex-col items-center justify-center px-6 py-12 text-center sm:min-h-[440px]">
            <PlayControl video={feature} onPlay={setPlaying} big />
            <h3 className="mt-6 text-2xl font-extrabold text-surface sm:text-4xl">{feature.title}</h3>
            <p className="mt-2 max-w-xl text-lg text-surface">{feature.text}</p>
          </div>
        </div>

        {/* Short guides: swipe on mobile, 4 across on desktop */}
        <ul className="-mx-4 mt-6 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:grid-cols-4">
          {guides.map((v) => (
            <li key={v.title} className="w-[78%] shrink-0 snap-start sm:w-auto">
              <div className="group relative isolate aspect-[4/3] overflow-hidden rounded-[22px] shadow-soft">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={v.poster} alt="" loading="lazy" className="absolute inset-0 -z-20 h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-text/90 via-text/40 to-text/10" />
                <div className="flex h-full flex-col items-center justify-center p-4 text-center">
                  <PlayControl video={v} onPlay={setPlaying} />
                  <p className="mt-auto font-bold text-surface">{v.title}</p>
                  <p className="text-sm text-surface">{v.text}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-center text-sm text-muted">Our videos are being made — they will appear here soon.</p>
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

// A real button when the video exists; otherwise a play badge with "Coming soon"
function PlayControl({ video, onPlay, big }: { video: Video; onPlay: (v: Video) => void; big?: boolean }) {
  const size = big ? "h-20 w-20 sm:h-24 sm:w-24" : "h-14 w-14";
  const icon = big ? "h-9 w-9 sm:h-10 sm:w-10" : "h-6 w-6";
  const circle = (
    <span className={`vs-pulse relative grid ${size} place-items-center rounded-full bg-primary text-surface shadow-lift transition duration-300 group-hover:scale-110`}>
      <Play className={`${icon} translate-x-[2px] fill-current`} aria-hidden />
    </span>
  );

  if (video.youtube) {
    return (
      <button type="button" onClick={() => onPlay(video)} className="group flex flex-col items-center gap-2" aria-label={`Play video: ${video.title}`}>
        {circle}
        <span className="text-sm font-semibold text-surface">Play this video</span>
      </button>
    );
  }
  return (
    <div className="flex flex-col items-center gap-2">
      {circle}
      <span className="inline-flex items-center gap-1 rounded-full bg-surface/90 px-3 py-1 text-sm font-semibold text-text">
        <Clock className="h-4 w-4" aria-hidden /> Coming soon
      </span>
    </div>
  );
}
