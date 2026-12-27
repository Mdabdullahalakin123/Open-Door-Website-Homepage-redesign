import { useEffect, useRef, useState } from "react";
import { residential, commercial, openers } from "../data/products";
import { content } from "../data/content";
import SectionHead from "./SectionHead";
import Intro from "./Intro";
import BgType from "./BgType";

const GAP = 24; // কার্ডের মাঝের ফাঁক (px)
const INTERVAL = 4500; // অটো স্লাইডের সময় (মিলিসেকেন্ড)

const Icon = ({ children }) => (
  <svg
    viewBox="0 0 24 24"
    aria-hidden="true"
    className="h-5 w-5 shrink-0 fill-none stroke-current"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    {children}
  </svg>
);

const tabs = [
  {
    key: "residential",
    label: "Residential",
    items: residential,
    icon: <Icon><path d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" /></Icon>,
  },
  {
    key: "commercial",
    label: "Commercial",
    items: commercial,
    icon: <Icon><path d="M4 21V5a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v16M14 9h5a1 1 0 0 1 1 1v11M8 8h2M8 12h2M8 16h2M3 21h18" /></Icon>,
  },
  {
    key: "openers",
    label: "Openers & Accessories",
    items: openers,
    icon: <Icon><rect x="8" y="2" width="8" height="20" rx="3" /><circle cx="12" cy="8" r="1.5" /><path d="M10 14h4M10 17h4" /></Icon>,
  },
];

const Arrow = ({ dir }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 fill-none stroke-current" strokeWidth="2.5">
    <path d={dir === "left" ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"} />
  </svg>
);

const arrowBtn =
  "absolute top-1/2 z-10 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-white/5 text-white transition-colors duration-200 hover:border-brand hover:bg-brand md:flex";

export default function Products() {
  const [active, setActive] = useState("residential");
  const [paused, setPaused] = useState(false);
  const [bar, setBar] = useState({ left: 0, width: 100 });
  const scroller = useRef(null);
  const current = tabs.find((t) => t.key === active);
  const b = content.betterDoors;
  const canScroll = bar.width < 99;

  const updateBar = () => {
    const el = scroller.current;
    if (!el) return;
    setBar({
      left: (el.scrollLeft / el.scrollWidth) * 100,
      width: (el.clientWidth / el.scrollWidth) * 100,
    });
  };

  const slide = (dir) => {
    const el = scroller.current;
    const first = el && el.firstElementChild;
    if (!first) return;

    const cardW = first.offsetWidth + GAP;
    const perView = Math.max(1, Math.round(el.clientWidth / cardW));
    const step = perView * cardW;

    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 5;
    const atStart = el.scrollLeft <= 5;

    if (dir > 0 && atEnd) el.scrollTo({ left: 0, behavior: "smooth" });
    else if (dir < 0 && atStart) el.scrollTo({ left: el.scrollWidth, behavior: "smooth" });
    else el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  // ট্যাব বদলালে শুরুতে ফিরে যাবে
  useEffect(() => {
    scroller.current?.scrollTo({ left: 0 });
    updateBar();
    window.addEventListener("resize", updateBar);
    return () => window.removeEventListener("resize", updateBar);
  }, [active]);

  // অটো স্লাইড (মাউস বা আঙুল রাখলে থামবে)
  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => slide(1), INTERVAL);
    return () => clearInterval(id);
  }, [paused, active]);

    // নেভবারের Residential / Commercial বাটন থেকে ট্যাব বদলানো
  useEffect(() => {
    const onSelect = (e) => {
      if (tabs.some((t) => t.key === e.detail)) setActive(e.detail);
    };
    window.addEventListener("select-product-tab", onSelect);
    return () => window.removeEventListener("select-product-tab", onSelect);
  }, []);
  
  return (
    <section id="products">
      {/* ইনট্রো */}
      <Intro />

      {/* পণ্য */}
      <div id="product-list" className="relative overflow-hidden scroll-mt-24 bg-charcoal py-16 text-white md:py-24">
        <BgType top="Garage Doors" bottom="Door Styles" />
        <div className="relative mx-auto max-w-[1840px] px-6">
          {/* ১) মাঝখানে শিরোনাম */}
          <SectionHead
            align="center"
            as="h3"
            size="md"
            upper={false}
            light
            title={b.stylesTitle}
            accent="hundreds of garage door styles"
            className="mx-auto max-w-[28em]"
          />

          {/* ২) আইকনসহ ক্যাটাগরির বাটন */}
          <div
            role="tablist"
            aria-label="Product categories"
            className="mt-9 flex flex-wrap justify-center gap-3"
          >
            {tabs.map((t) => (
              <button
                key={t.key}
                type="button"
                role="tab"
                aria-selected={active === t.key}
                onClick={() => setActive(t.key)}
                className={`inline-flex min-h-[52px] items-center gap-3 rounded-full border-2 px-6 font-nav text-sm font-black uppercase tracking-wide transition-colors duration-200 md:px-8 md:text-base ${
                  active === t.key
                    ? "border-brand bg-brand text-white"
                    : "border-white/25 text-white hover:border-white"
                }`}
              >
                {t.icon}
                {t.label}
              </button>
            ))}
          </div>

          {/* ৩) কার্ডের সারি, দুই পাশে তীর */}
          <div
            className="relative mt-12 md:px-16"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
            onTouchStart={() => setPaused(true)}
            onTouchEnd={() => setPaused(false)}
          >
            {canScroll && (
              <>
                <button type="button" onClick={() => slide(-1)} aria-label="Previous" className={`${arrowBtn} left-0`}>
                  <Arrow dir="left" />
                </button>
                <button type="button" onClick={() => slide(1)} aria-label="Next" className={`${arrowBtn} right-0`}>
                  <Arrow dir="right" />
                </button>
              </>
            )}

            <div
              ref={scroller}
              onScroll={updateBar}
              className="flex snap-x snap-mandatory gap-6 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {current.items.map((p) => (
                <article
                  key={p.title}
                  className="group flex w-[85%] shrink-0 snap-start flex-col sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"
                >
                  <a href={p.link} className="block overflow-hidden rounded-xl bg-neutral-800">
                    <img
                      src={p.img}
                      alt={p.title}
                      loading="lazy"
                      className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </a>

                  <h3 className="mt-5 font-display text-[clamp(22px,1.7vw,34px)] font-bold leading-tight">
                    <a href={p.link} className="transition-colors duration-200 group-hover:text-brand">
                      {p.title}
                    </a>
                  </h3>

                  <a
                    href={p.link}
                    className="mt-auto inline-flex w-fit items-center gap-2 rounded-full border border-white/30 px-5 py-2.5 font-nav text-xs font-bold uppercase tracking-[.14em] text-white transition-colors duration-200 group-hover:border-brand group-hover:bg-brand"
                    style={{ marginTop: "1.25rem" }}
                  >
                    {p.cta || "Read More"}
                    <Arrow dir="right" />
                  </a>
                </article>
              ))}
            </div>
          </div>

          {canScroll && (
            <div aria-hidden="true" className="mx-auto mt-10 h-1 max-w-[320px] overflow-hidden rounded-full bg-white/20">
              <div
                className="h-full rounded-full bg-brand transition-all duration-300"
                style={{ marginLeft: `${bar.left}%`, width: `${bar.width}%` }}
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}