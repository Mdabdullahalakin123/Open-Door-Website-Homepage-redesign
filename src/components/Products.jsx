import { useEffect, useRef, useState } from "react";
import { residential, commercial, openers } from "../data/products";

const tabs = [
  { key: "residential", label: "Residential", items: residential },
  { key: "commercial", label: "Commercial", items: commercial },
  { key: "openers", label: "Openers & Accessories", items: openers },
];

const GAP = 24; // কার্ডের মাঝের ফাঁক (px)
const INTERVAL = 3000; // কত মিলিসেকেন্ড পরপর স্লাইড হবে
const ONE_AT_A_TIME = false; // true দিলে একবারে ১টা কার্ড সরবে

export default function Products() {
  const [active, setActive] = useState("residential");
  const [paused, setPaused] = useState(false);
  const scroller = useRef(null);
  const current = tabs.find((t) => t.key === active);

  const slideNext = () => {
    const el = scroller.current;
    const first = el && el.firstElementChild;
    if (!first) return;

    const cardW = first.offsetWidth + GAP;
    const perView = Math.max(1, Math.round(el.clientWidth / cardW));
    const step = ONE_AT_A_TIME ? cardW : perView * cardW;

    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 5;
    if (atEnd) el.scrollTo({ left: 0, behavior: "smooth" });
    else el.scrollBy({ left: step, behavior: "smooth" });
  };

  // ট্যাব বদলালে শুরুতে ফিরে যাবে
  useEffect(() => {
    scroller.current?.scrollTo({ left: 0 });
  }, [active]);

  // অটো স্লাইড (মাউস বা আঙুল রাখলে থামবে)
  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(slideNext, INTERVAL);
    return () => clearInterval(id);
  }, [paused, active]);

  return (
    <section id="products" className="py-16 md:py-24">
      <div className="mx-auto max-w-[1160px] px-6">
        {/* ইনট্রো */}
        <div className="grid items-center gap-12 md:grid-cols-2 md:gap-20">
          <div>
            <span aria-hidden="true" className="block h-1 w-14 bg-brand" />
            <h2 className="mt-6 font-display text-[clamp(38px,5.2vw,62px)] font-bold uppercase leading-[.98] tracking-tight">
              Better doors
              <span className="block text-brand">&amp; better service</span>
            </h2>
            <h3 className="mt-5 font-nav text-sm font-bold uppercase tracking-[.16em] text-neutral-500">
              Pioneer Door – your Overhead Door Company of Cook Inlet™
            </h3>

            <div aria-hidden="true" className="mt-6 flex items-center gap-3">
              <span className="h-px w-16 bg-brand" />
              <span className="h-px flex-1 bg-neutral-300" />
            </div>

            <p className="mt-6 text-lg leading-relaxed text-neutral-600">
              We install and repair residential and commercial garage doors,
              openers and accessories. Our experienced service team works on all
              brands of overhead doors, so your home or business has safe,
              reliable access every day.
            </p>
          </div>

          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute -bottom-4 -right-4 h-full w-full rounded-xl border-2 border-brand/70"
            />
            <img
              src="https://overheaddoorcookinlet.com/wp-content/uploads/2023/05/SignatureCarriage-580BNr-jpg.webp"
              alt="Signature Carriage Collection Garage Doors"
              className="relative aspect-[4/3] w-full rounded-xl object-cover shadow-lg shadow-black/10"
            />
          </div>
        </div>

        {/* পণ্য */}
        <div className="mt-16 md:mt-24">
          <h3 className="font-display text-[clamp(26px,3.2vw,36px)] font-bold leading-tight">
            Choose from hundreds of garage door styles!
          </h3>

          <div
            role="tablist"
            className="mt-6 flex flex-wrap gap-x-10 gap-y-1 border-b-2 border-neutral-300"
          >
            {tabs.map((t) => (
              <button
                key={t.key}
                type="button"
                role="tab"
                aria-selected={active === t.key}
                onClick={() => setActive(t.key)}
                className={`-mb-0.5 border-b-4 hover:cursor-pointer pb-3 pt-1 font-nav text-base font-black uppercase tracking-wide transition-colors duration-200 md:text-lg ${
                  active === t.key
                    ? "border-brand text-brand"
                    : "border-transparent text-ink hover:border-neutral-400"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div
            ref={scroller}
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
            onTouchStart={() => setPaused(true)}
            onTouchEnd={() => setPaused(false)}
            className="mt-8 flex snap-x snap-mandatory gap-6 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {current.items.map((p) => (
              <article
                key={p.title}
                className="group flex w-[85%] shrink-0 snap-start flex-col border border-neutral-200 bg-white transition-colors duration-200 hover:border-neutral-400 sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"
              >
                <a href={p.link} className="block overflow-hidden">
                  <img
                    src={p.img}
                    alt={p.title}
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover"
                  />
                </a>
                <div className="flex flex-1 flex-col gap-3 p-5">
                  <h3 className="font-display text-2xl font-bold leading-tight">
                    <a
                      href={p.link}
                      className="transition-colors duration-200 group-hover:text-brand"
                    >
                      {p.title}
                    </a>
                  </h3>
                  <a
                    href={p.link}
                    className="mt-auto font-nav text-sm font-bold uppercase tracking-wide text-brand hover:underline"
                  >
                    Read more
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
