import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { reviews, reviewUrl } from "../data/reviews";
import { videoTestimonials } from "../data/testimonials";
import { getYouTubeId } from "../lib/youtube";
import SectionHead from "./SectionHead";

const GAP = 20; // রিভিউ কার্ডের ফাঁক (px), gap-5-এর সমান
const INTERVAL = 6000; // অটো স্লাইডের সময় (মিলিসেকেন্ড)

const Stars = () => (
  <div className="flex gap-0.5" role="img" aria-label="5 out of 5 stars">
    {[0, 1, 2, 3, 4].map((i) => (
      <svg key={i} viewBox="0 0 24 24" aria-hidden="true" className="h-3.5 w-3.5 fill-[#fbbc04]">
        <path d="M12 2l3 6.9 7.5.7-5.7 4.9 1.7 7.3L12 17.8 5.5 21.8l1.7-7.3L1.5 9.6l7.5-.7z" />
      </svg>
    ))}
  </div>
);

// Google-এর আসল রঙিন "G"
const GLogo = () => (
  <svg viewBox="0 0 48 48" aria-hidden="true" className="h-[18px] w-[18px]">
    <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
    <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
    <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
    <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
  </svg>
);

const Arrow = ({ dir }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 fill-none stroke-current" strokeWidth="2.5">
    <path d={dir === "left" ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"} />
  </svg>
);

const PlayIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="ml-0.5 h-5 w-5 fill-current">
    <path d="M8 5v14l11-7z" />
  </svg>
);

// সাদা ফ্রেমে বাঁধানো ভিডিও
function Frame({ v, i, onOpen }) {
  const id = getYouTubeId(v.youtube);
  const [fallback, setFallback] = useState(false);

  return (
    <button
      type="button"
      onClick={(e) => onOpen(e.currentTarget)}
      aria-label={`Play video${v.name ? `: ${v.name}` : ""}`}
      className={`group block w-full bg-white p-3 shadow-2xl shadow-black/40 transition-transform duration-500 hover:-translate-y-1 hover:rotate-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand ${
        i % 2 ? "lg:rotate-[1.5deg]" : "lg:-rotate-[1.5deg]"
      }`}
    >
      <span className="relative block aspect-video overflow-hidden bg-neutral-300">
        <img
          src={`https://i.ytimg.com/vi/${id}/${fallback ? "hqdefault" : "maxresdefault"}.jpg`}
          onLoad={(e) => {
            if (!fallback && e.currentTarget.naturalWidth <= 120) setFallback(true);
          }}
          alt=""
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <span className="absolute bottom-3 right-3 flex h-12 w-12 items-center justify-center rounded-full bg-brand text-white shadow-lg ring-4 ring-white transition-transform duration-300 group-hover:scale-110">
          <PlayIcon />
        </span>
      </span>
      {v.name ? (
        <span className="block pb-1 pt-4 text-center">
          <span className="block font-display text-2xl font-bold leading-none text-ink">
            {v.name}
          </span>
          {v.title && (
            <span className="mt-2 block font-nav text-xs font-bold uppercase tracking-[.16em] text-brand-dark">
              {v.title}
            </span>
          )}
        </span>
      ) : (
        <span className="block h-5" />
      )}
    </button>
  );
}

// বড় ভিডিও প্লেয়ার
function Lightbox({ video, onClose }) {
  const id = getYouTubeId(video.youtube);
  const closeRef = useRef(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const raf = requestAnimationFrame(() => setShow(true));
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      cancelAnimationFrame(raf);
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Customer testimonial video"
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
        style={{ width: "min(100%, 1200px, calc((100vh - 8rem) * 16 / 9))" }}
        className={`aspect-video overflow-hidden rounded-xl bg-black shadow-2xl transition-transform duration-300 ${
          show ? "scale-100" : "scale-95"
        }`}
      >
        <iframe
          className="h-full w-full"
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1`}
          title={video.name || "Customer testimonial video"}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
        />
      </div>
    </div>,
    document.body
  );
}

// রিভিউ কার্ড
function ReviewCard({ r }) {
  const [open, setOpen] = useState(false);
  const [more, setMore] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const check = () => {
      const el = ref.current;
      if (el && !open) setMore(el.scrollHeight > el.clientHeight + 1);
    };
    check();
    document.fonts?.ready.then(check);
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, [r.text, open]);

  return (
    <article className="flex snap-start flex-col rounded-xl border border-white/10 bg-white/[0.05] p-6 transition-colors duration-300 hover:border-white/30">
      <div className="flex items-center justify-between">
        <span aria-hidden="true" className="block h-6 font-display text-6xl font-bold leading-[.85] text-brand">
          “
        </span>
        <Stars />
      </div>

      <p
        ref={ref}
        className={`mt-4 min-h-[7rem] text-[15px] leading-7 text-white/85 ${open ? "" : "line-clamp-4"}`}
      >
        {r.text}
      </p>

      <div className="mt-2 h-8">
        {more && (
          <button
            type="button"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
            className="rounded-full border border-white/25 px-3.5 py-1.5 font-nav text-[11px] font-bold uppercase tracking-[.14em] transition-colors duration-200 hover:border-brand hover:bg-brand"
          >
            {open ? "Show less" : "Read more"}
          </button>
        )}
      </div>

      <div className="mt-auto flex items-end justify-between gap-3 border-t border-white/10 pt-4">
        <div>
          <h4 className="font-display text-[clamp(20px,1.4vw,28px)] font-bold leading-none">{r.name}</h4>
          <p className="mt-1.5 text-[13px] text-white/55">{r.date} · Posted on Google</p>
        </div>
        <span aria-hidden="true" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white">
          <GLogo />
        </span>
      </div>
    </article>
  );
}

// পেছনের ফাঁপা বড় অক্ষর
const outline = (opacity) => ({
  color: "transparent",
  WebkitTextStroke: `2px rgba(255,255,255,${opacity})`,
});

export default function Reviews() {
  const [paused, setPaused] = useState(false);
  const [page, setPage] = useState({ now: 1, total: 1 });
  const [video, setVideo] = useState(null);
  const scroller = useRef(null);
  const opener = useRef(null);
  const videos = videoTestimonials.filter((v) => getYouTubeId(v.youtube));
  const hasVideos = videos.length > 0;

  const measure = () => {
    const el = scroller.current;
    if (!el) return;
    const w = el.clientWidth + GAP;
    const total = Math.max(1, Math.ceil((el.scrollWidth + GAP - 2) / w));
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 5;
    setPage({ total, now: atEnd ? total : Math.round(el.scrollLeft / w) + 1 });
  };

  const slide = (dir) => {
    const el = scroller.current;
    if (!el) return;
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 5;
    const atStart = el.scrollLeft <= 5;
    if (dir > 0 && atEnd) el.scrollTo({ left: 0, behavior: "smooth" });
    else if (dir < 0 && atStart) el.scrollTo({ left: el.scrollWidth, behavior: "smooth" });
    else el.scrollBy({ left: dir * (el.clientWidth + GAP), behavior: "smooth" });
  };

  useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  useEffect(() => {
    if (paused || video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => slide(1), INTERVAL);
    return () => clearInterval(id);
  }, [paused, video]);

  const openVideo = (v, el) => {
    opener.current = el;
    setVideo(v);
  };
  const closeVideo = () => {
    setVideo(null);
    opener.current?.focus?.();
  };

  return (
    <section id="reviews" className="relative overflow-hidden bg-charcoal text-white">
      {/* পেছনের টাইপোগ্রাফি */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-3 -translate-x-1/2 select-none whitespace-nowrap font-display font-bold uppercase leading-none"
        style={{ fontSize: "clamp(70px, 14vw, 300px)", ...outline(0.07) }}
      >
        Testimonials
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-[0.18em] right-0 select-none whitespace-nowrap font-display font-bold uppercase leading-none"
        style={{ fontSize: "clamp(120px, 20vw, 420px)", ...outline(0.05) }}
      >
        Reviews
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -left-4 top-1/3 select-none font-display font-bold leading-none"
        style={{ fontSize: "clamp(260px, 30vw, 600px)", ...outline(0.05) }}
      >
        “
      </span>

      <div className="relative mx-auto max-w-[1840px] px-6 py-20 md:py-28">
        <SectionHead align="center" title="Testimonials" light />

        <div className={`mt-16 grid gap-14 ${hasVideos ? "lg:grid-cols-[.75fr_1.25fr] lg:gap-16" : ""}`}>
          {/* বাঁ দিক: ফ্রেমে বাঁধানো দুই ভিডিও */}
          {hasVideos && (
            <div className="mx-auto grid w-full max-w-[560px] content-center gap-10 sm:max-lg:max-w-none sm:max-lg:grid-cols-2">
              {videos.map((v, i) => (
                <Frame key={v.youtube} v={v} i={i} onOpen={(el) => openVideo(v, el)} />
              ))}
            </div>
          )}

          {/* ডান দিক: রিভিউ */}
          <div className="min-w-0">
            <div className="flex items-center justify-between gap-4 border-b border-white/20 pb-5">
              <div className="flex items-center gap-4">
                <span aria-hidden="true" className="h-0.5 w-10 bg-brand" />
                <h3 className="font-nav text-sm font-bold uppercase tracking-[.2em] md:text-base">
                  Customer Reviews
                </h3>
              </div>
              <div className="flex items-center gap-4">
                <p className="font-display text-xl font-bold tabular-nums" aria-hidden="true">
                  {page.now}
                  <span className="text-white/40"> / {page.total}</span>
                </p>
                <div className="flex gap-2">
                  <button type="button" onClick={() => slide(-1)} aria-label="Previous reviews" className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 transition-colors duration-200 hover:border-brand hover:bg-brand">
                    <Arrow dir="left" />
                  </button>
                  <button type="button" onClick={() => slide(1)} aria-label="Next reviews" className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 transition-colors duration-200 hover:border-brand hover:bg-brand">
                    <Arrow dir="right" />
                  </button>
                </div>
              </div>
            </div>

            <div
              ref={scroller}
              onScroll={measure}
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
              onFocus={() => setPaused(true)}
              onBlur={() => setPaused(false)}
              onTouchStart={() => setPaused(true)}
              onTouchEnd={() => setPaused(false)}
              className={`mt-6 grid snap-x snap-mandatory grid-flow-col gap-5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden auto-cols-[86%] sm:grid-rows-2 sm:auto-cols-[calc(50%-10px)] ${
                hasVideos ? "" : "xl:auto-cols-[calc(25%-15px)]"
              }`}
            >
              {reviews.map((r) => (
                <ReviewCard key={r.name} r={r} />
              ))}
            </div>
          </div>
        </div>

        <div className="mt-14 text-center">
          <a
            href={reviewUrl}
            className="group inline-flex items-center gap-3 border-2 border-brand bg-brand px-8 py-4 font-nav text-sm font-bold uppercase tracking-wide text-white transition-colors duration-200 hover:border-white hover:bg-white hover:text-ink"
          >
            Leave a review!
            <span className="transition-transform duration-300 group-hover:translate-x-1.5">
              <Arrow dir="right" />
            </span>
          </a>
        </div>
      </div>

      {video && <Lightbox video={video} onClose={closeVideo} />}
    </section>
  );
}