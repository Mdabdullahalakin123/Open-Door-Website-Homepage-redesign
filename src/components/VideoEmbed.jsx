import { useState } from "react";
import { getYouTubeId } from "../lib/youtube";

// যেকোনো YouTube লিংক থেকে ১১ অক্ষরের ভিডিও আইডি বের করে

const PlayIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="ml-1 h-8 w-8 fill-current">
    <path d="M8 5v14l11-7z" />
  </svg>
);

export default function VideoEmbed({ url, caption }) {
  const id = getYouTubeId(url);
  const [playing, setPlaying] = useState(false);

  if (!id) return null;

  return (
    <figure>
      <div className="relative aspect-video overflow-hidden rounded-xl border border-neutral-200 bg-neutral-900 shadow-sm">
        {playing ? (
          <iframe
            className="absolute inset-0 h-full w-full"
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
            title={caption || "Customer testimonial video"}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            aria-label={`Play video${caption ? `: ${caption}` : ""}`}
            className="group absolute inset-0"
          >
            <img
              src={`https://i.ytimg.com/vi/${id}/maxresdefault.jpg`}
              onLoad={(e) => {
                // maxres না থাকলে YouTube ছোট ছবি দেয়, তখন hq ছবিতে ফিরি
                if (e.currentTarget.naturalWidth <= 120) {
                  e.currentTarget.src = `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
                }
              }}
              alt=""
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
            <span className="absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-brand text-white shadow-lg ring-4 ring-white/40 transition-all duration-300 group-hover:scale-110 group-hover:bg-brand-dark">
              <PlayIcon />
            </span>
          </button>
        )}
      </div>
      {caption && (
        <figcaption className="mt-3 text-center font-display text-xl font-bold">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}