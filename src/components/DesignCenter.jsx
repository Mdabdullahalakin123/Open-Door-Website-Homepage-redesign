import { useEffect, useRef, useState } from "react";
import { content } from "../data/content";
import SectionHead from "./SectionHead";

const UP = "https://overheaddoorcookinlet.com/wp-content/uploads/";
const LOGO = UP + "2024/08/Overhead-Door-Company-DoorDreamer-logo.webp";

const doors = [
  { name: "Signature® Carriage Collection Garage Doors", img: UP + "2023/05/SignatureCarriage-580BNr-jpg.webp" },
  { name: "Modern Aluminum Garage Doors", img: UP + "2023/05/Modern-Aluminum-Model-9920-521-Black-Satin-1030x579.webp" },
  { name: "Carriage House Collection Garage Doors", img: UP + "2023/05/Carriage-House-Horizontal-Vertical-Overlays-Model-7540-307-Walnut-Plain-Square-1030x579.webp" },
  { name: "Traditional Steel Garage Doors", img: UP + "2023/05/Traditional-Steel-Long-Panel-Model-1500-181-White-LongWindow-2-1030x579.webp" },
];

const DURATION = 4500; // প্রতিটা ছবি কতক্ষণ থাকবে (মিলিসেকেন্ড)
const TICK = 50;

const ArrowIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 fill-none stroke-current" strokeWidth="2.5">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

const corners = [
  "left-0 top-0 border-l-2 border-t-2",
  "right-0 top-0 border-r-2 border-t-2",
  "bottom-0 left-0 border-b-2 border-l-2",
  "bottom-0 right-0 border-b-2 border-r-2",
];

export default function DesignCenter() {
  const d = content.designCenter;
  const [sel, setSel] = useState(0);
  const [progress, setProgress] = useState(0);
  const [paused, setPaused] = useState(false);
  const prog = useRef(0);

  // অটো বদল + প্রগতি-রেখা (মাউস রাখলে থামবে)
  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => {
      prog.current += (TICK / DURATION) * 100;
      if (prog.current >= 100) {
        prog.current = 0;
        setSel((s) => (s + 1) % doors.length);
      }
      setProgress(prog.current);
    }, TICK);
    return () => clearInterval(id);
  }, [paused]);

  const pick = (i) => {
    prog.current = 0;
    setProgress(0);
    setSel(i);
  };

  return (
    <section id="design-center" className="relative overflow-hidden bg-charcoal text-white">
      {/* ব্লুপ্রিন্টের ছক */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage:
            "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          WebkitMaskImage: "radial-gradient(ellipse at 70% 45%, #000 15%, transparent 72%)",
          maskImage: "radial-gradient(ellipse at 70% 45%, #000 15%, transparent 72%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_88%_12%,rgba(239,0,53,0.25),transparent_42%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-48 -top-48 h-[560px] w-[560px] rounded-full border border-white/10"
      />

      <div className="relative mx-auto grid max-w-[1840px] items-center gap-16 px-6 py-20 md:py-28 lg:grid-cols-[.9fr_1.1fr] lg:gap-20">
        {/* বাঁ দিক: লেখা */}
        <div>
          <span className="mb-8 inline-flex rounded-xl bg-white px-4 py-3 shadow-lg">
            <img src={LOGO} alt="Overhead Door Company DoorDreamer logo" className="h-9 w-auto" />
          </span>

          <SectionHead title={d.heading} accent="design center" light />

          <p className="mt-7 max-w-[36em] text-lg leading-8 text-white/75">{d.body}</p>

          <a
            href={d.url}
            className="group mt-10 inline-flex items-center gap-3 border-2 border-brand bg-brand px-8 py-4 font-nav text-sm font-bold uppercase tracking-wide text-white transition-colors duration-200 hover:border-white hover:bg-white hover:text-ink"
          >
            {d.button}
            <span className="transition-transform duration-300 group-hover:translate-x-1.5">
              <ArrowIcon />
            </span>
          </a>
        </div>

        {/* ডান দিক: নকশার মঞ্চ */}
        <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
          <div className="relative p-4">
            {corners.map((c) => (
              <span key={c} aria-hidden="true" className={`absolute h-7 w-7 border-brand ${c}`} />
            ))}

            <a
              href={d.url}
              aria-label={d.heading}
              className="relative block aspect-[16/10] overflow-hidden rounded-md bg-neutral-800 shadow-2xl"
            >
              {doors.map((x, i) => (
                <img
                  key={x.name}
                  src={x.img}
                  alt={i === sel ? x.name : ""}
                  loading="lazy"
                  className={`absolute inset-0 h-full w-full object-cover ${
                    i === sel ? "scale-105 opacity-100" : "scale-100 opacity-0"
                  }`}
                  style={{ transition: "opacity 1000ms ease, transform 6000ms ease-out" }}
                />
              ))}
            </a>
          </div>

          {/* ফিল্মস্ট্রিপ থাম্বনেইল */}
          <div className="mt-3 grid grid-cols-4 gap-3 px-4">
            {doors.map((x, i) => (
              <button
                key={x.name}
                type="button"
                onClick={() => pick(i)}
                aria-label={x.name}
                aria-pressed={i === sel}
                className={`relative aspect-[16/10] overflow-hidden rounded transition-opacity duration-300 ${
                  i === sel ? "opacity-100" : "opacity-50 hover:opacity-90"
                }`}
              >
                <img src={x.img} alt="" loading="lazy" className="h-full w-full object-cover" />
                {i === sel && (
                  <span className="absolute inset-x-0 bottom-0 h-1 bg-white/30">
                    <span className="block h-full bg-brand" style={{ width: `${progress}%` }} />
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}