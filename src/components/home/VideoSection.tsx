"use client";

import { useState } from "react";
import { Play } from "lucide-react";
import Modal from "../Modal";

// Video section, playlist style: one big 16:9 video, and next to it (below on mobile)
// a list of 16:9 thumbnails. Every frame keeps the video's own 16:9 shape, so nothing
// is cropped, and the whole section fits on one laptop screen.
// Pictures are Mixkit stock footage (free licence: #6562, #4915, #4766, #4711, #5550,
// #5959). Dukhee's own videos aren't made yet, so the play buttons say "Coming soon".
// When a video is on YouTube, put its id in `youtube` and the button plays it in a pop-up.
type Video = { title: string; poster: string; youtube?: string };

const feature: Video = { title: "Dukhee in 2 minutes", poster: "/videos/feature.jpg" };

const list: Video[] = [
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
    <section id="videos" className="bg-surface py-10 sm:py-12 lg:py-7">
      <div className="mx-auto max-w-5xl px-4">
        <h2 className="mb-6 text-center text-[1.75rem] font-bold leading-tight sm:text-4xl lg:mb-5">Watch how Dukhee works</h2>

        <div className="grid gap-4 lg:grid-cols-[minmax(0,2.09fr)_minmax(0,1fr)] lg:gap-5">
          {/* Big video — exact 16:9, like the footage itself */}
          <div className="group relative isolate aspect-video overflow-hidden rounded-[22px] bg-text shadow-lift">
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
            <div aria-hidden className="absolute inset-0 -z-10 bg-text/40" />
            <div className="grid h-full place-items-center">
              <PlayControl video={feature} onPlay={setPlaying} big />
            </div>
          </div>

          {/* Playlist: a row you swipe on mobile; a column beside the big video on desktop */}
          <div className="relative min-h-0">
            <div className="vs-list -mx-4 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 pb-1 sm:gap-4 lg:absolute lg:inset-0 lg:mx-0 lg:flex-col lg:snap-y lg:overflow-y-auto lg:overflow-x-hidden lg:px-0 lg:pb-0 lg:pr-1">
              {list.map((v) => (
                <div
                  key={v.title}
                  className="group relative isolate aspect-video w-[62%] shrink-0 snap-start overflow-hidden rounded-[16px] bg-text shadow-soft sm:w-[38%] lg:w-full"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={v.poster} alt="" loading="lazy" className="absolute inset-0 -z-20 h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                  <div aria-hidden className="absolute inset-0 -z-10 bg-text/35 transition group-hover:bg-text/45" />
                  <div className="grid h-full place-items-center">
                    <PlayControl video={v} onPlay={setPlaying} />
                  </div>
                </div>
              ))}
            </div>
          </div>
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
        big ? "vs-pulse h-16 w-16 bg-primary text-surface sm:h-20 sm:w-20" : "h-10 w-10 bg-surface text-text sm:h-11 sm:w-11"
      }`}
    >
      <Play className={`${big ? "h-7 w-7 sm:h-9 sm:w-9" : "h-4 w-4 sm:h-5 sm:w-5"} translate-x-[2px] fill-current`} aria-hidden />
    </span>
  );
  const label = `font-semibold text-surface ${big ? "text-sm sm:text-base" : "text-xs"}`;

  if (video.youtube) {
    return (
      <button type="button" onClick={() => onPlay(video)} className="group flex flex-col items-center gap-2" aria-label={`Play video: ${video.title}`}>
        {circle}
        <span className={label}>Play this video</span>
      </button>
    );
  }
  return (
    <div className="flex flex-col items-center gap-2" title={`${video.title} — coming soon`}>
      {circle}
      <span className={label}>Video coming soon</span>
    </div>
  );
}
