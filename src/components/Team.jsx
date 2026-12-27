import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { team } from "../data/team";
import { getYouTubeId } from "../lib/youtube";
import BgType from "./BgType";

const PlayIcon = ({ className = "h-5 w-5" }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className={`${className} ml-0.5 fill-current`}>
    <path d="M8 5v14l11-7z" />
  </svg>
);

const Chevron = ({ dir }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 fill-none stroke-current" strokeWidth="2.5">
    <path d={dir === "left" ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"} />
  </svg>
);

const PersonIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="h-20 w-20 fill-neutral-400">
    <path d="M12 12a5 5 0 1 0 0-10 5 5 0 0 0 0 10zm0 2c-4.4 0-8 2.2-8 5v1a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-1c0-2.8-3.6-5-8-5z" />
  </svg>
);

// YouTube-এর থাম্বনেইল: সবচেয়ে ভালো মান আগে, না থাকলে পরেরটা।
// 4:3 ছবির ওপর-নিচের কালো পাড় সামান্য বড় করে কেটে ফেলা হয়
const LEVELS = ["maxresdefault", "sddefault", "hqdefault"];

function Thumb({ id, focus = 72, poster }) {
  const [level, setLevel] = useState(0);
  const src = poster || `https://i.ytimg.com/vi/${id}/${LEVELS[level]}.jpg`;
  const next = () => setLevel((l) => Math.min(l + 1, LEVELS.length - 1));
  const letterboxed = !poster && level > 0;

  return (
    <img
      src={src}
      onLoad={(e) => {
        if (!poster && e.currentTarget.naturalWidth <= 120) next();
      }}
      onError={() => {
        if (!poster) next();
      }}
      alt=""
      loading="lazy"
      className="h-full w-full object-cover"
      style={{
        objectPosition: `${focus}% center`,
        transformOrigin: `${focus}% 50%`,
        transform: letterboxed ? "scale(1.34)" : undefined,
      }}
    />
  );
}
// সাদা ফ্রেমে বাঁধানো ছবির মতো কার্ড: ছবির নিচে নাম ও পদ ফ্রেমের ভেতরেই
function Card({ m, onOpen }) {
  const id = getYouTubeId(m.youtube);

  const caption = (
    <div className="px-2 pb-2 pt-5 text-center md:pb-3">
      <p className="font-display text-[clamp(24px,1.9vw,40px)] font-bold leading-none text-ink">
        {m.name}
      </p>
      {m.role && (
        <p className="mt-2 font-nav text-xs font-bold uppercase tracking-[.16em] text-brand-dark">
          {m.role}
        </p>
      )}
    </div>
  );

  // ভিডিও না থাকলে নিষ্ক্রিয় ফ্রেম
  if (!id) {
    return (
      <div className="bg-white p-3 shadow-xl md:p-4">
        <div className="flex aspect-[4/5] items-center justify-center bg-neutral-200">
          <PersonIcon />
        </div>
        {caption}
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={(e) => onOpen(e.currentTarget)}
      aria-label={`Play video: ${m.name}`}
      className="group block w-full bg-white p-3 text-left shadow-xl transition-transform duration-300 hover:-translate-y-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white md:p-4"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-neutral-300">
        <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-105">
          <Thumb id={id} focus={m.focus ?? 72} />
        </div>
        <span className="absolute bottom-3 right-3 flex h-12 w-12 items-center justify-center rounded-full bg-brand text-white shadow-lg ring-4 ring-white transition-transform duration-300 group-hover:scale-110">
          <PlayIcon />
        </span>
      </div>
      {caption}
    </button>
  );
}

// বড় ভিডিও প্লেয়ার (পুরো পেজের ওপরে)
function Lightbox({ items, index, onClose, onChange }) {
  const m = items[index];
  const id = getYouTubeId(m.youtube);
  const [show, setShow] = useState(false);
  const closeRef = useRef(null);

  useEffect(() => {
    const raf = requestAnimationFrame(() => setShow(true));
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onChange(1);
      if (e.key === "ArrowLeft") onChange(-1);
    };
    window.addEventListener("keydown", onKey);

    return () => {
      cancelAnimationFrame(raf);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Video: ${m.name}`}
      onClick={onClose}
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm transition-opacity duration-300 md:p-10 ${
        show ? "opacity-100" : "opacity-0"
      }`}
    >
      <button
        ref={closeRef}
        type="button"
        onClick={onClose}
        aria-label="Close video"
        className="fixed right-4 top-4 z-10 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white transition-colors duration-200 hover:bg-brand md:right-8 md:top-8"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true" className="h-6 w-6 fill-none stroke-current" strokeWidth="2.5">
          <path d="M6 6l12 12M18 6L6 18" />
        </svg>
      </button>

      <div
        onClick={(e) => e.stopPropagation()}
        style={{ width: "min(100%, 1200px, calc((100vh - 11rem) * 16 / 9))" }}
        className={`transition-all duration-300 ${show ? "scale-100 opacity-100" : "scale-95 opacity-0"}`}
      >
        <div className="relative aspect-video overflow-hidden rounded-xl bg-black shadow-2xl">
          <iframe
            key={id}
            className="absolute inset-0 h-full w-full"
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
            title={m.name}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
          />
        </div>

        <div className="mt-4 flex items-center justify-between gap-4 text-white">
          <div>
            <span className="block h-0.5 w-8 bg-brand" />
            <p className="mt-2 font-display text-[clamp(22px,2vw,36px)] font-bold leading-none">
              {m.name}
            </p>
            {m.role && (
              <p className="mt-1.5 font-nav text-xs font-bold uppercase tracking-[.14em] text-white/70">
                {m.role}
              </p>
            )}
          </div>

          {items.length > 1 && (
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => onChange(-1)}
                aria-label="Previous video"
                className="flex h-12 w-12 items-center justify-center rounded-full border border-white/30 transition-colors duration-200 hover:border-brand hover:bg-brand"
              >
                <Chevron dir="left" />
              </button>
              <button
                type="button"
                onClick={() => onChange(1)}
                aria-label="Next video"
                className="flex h-12 w-12 items-center justify-center rounded-full border border-white/30 transition-colors duration-200 hover:border-brand hover:bg-brand"
              >
                <Chevron dir="right" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
}

// সদস্য সংখ্যা অনুযায়ী কলাম (ফাঁকা শেষ সারি এড়াতে)
function gridClass(n) {
  if (n === 1) return "mx-auto max-w-[360px]";
  if (n === 2) return "mx-auto max-w-[760px] sm:grid-cols-2";
  if (n === 3) return "mx-auto max-w-[1100px] sm:grid-cols-3";
  if (n === 4 || n === 8) return "sm:grid-cols-2 lg:grid-cols-4";
  if (n % 3 === 0) return "sm:grid-cols-2 lg:grid-cols-3";
  return "sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4";
}

export default function Team() {
  // শুধু যেগুলোর YouTube লিংক ঠিক আছে সেগুলোই বড় প্লেয়ারে ঘুরবে
  const playable = team
    .map((m, i) => ({ ...m, i }))
    .filter((m) => getYouTubeId(m.youtube));

  const [idx, setIdx] = useState(null); // playable-এর কত নম্বর ভিডিও খোলা
  const opener = useRef(null);

  const openAt = (teamIndex, el) => {
    const p = playable.findIndex((x) => x.i === teamIndex);
    if (p >= 0) {
      opener.current = el;
      setIdx(p);
    }
  };

  const close = () => {
    setIdx(null);
    opener.current?.focus?.();
  };

  const change = (d) => setIdx((i) => (i + d + playable.length) % playable.length);

  return (
    <section id="team" className="relative overflow-hidden bg-brand-dark py-20 text-white md:py-28">
      <BgType top="Our Team" bottom="Pioneer Door" line={0.25} fill={0.04} />     
  
      <div className="relative mx-auto max-w-[1840px] px-6">
        <div className="text-center">
          <span aria-hidden="true" className="mx-auto block h-1 w-14 bg-white" />
          <h2 className="mt-5 font-display text-[clamp(38px,4.8vw,88px)] font-bold uppercase leading-[1.02] tracking-tight">
            <span className="text-white/60">Meet</span> our team
          </h2>
        </div>

        <div className={`mt-14 grid gap-x-8 gap-y-12 md:gap-x-10 ${gridClass(team.length)}`}>
          {team.map((m, i) => (
            <Card key={i} m={m} onOpen={(el) => openAt(i, el)} />
          ))}
        </div>
      </div>

      {idx !== null && (
        <Lightbox items={playable} index={idx} onClose={close} onChange={change} />
      )}
    </section>
  );
}