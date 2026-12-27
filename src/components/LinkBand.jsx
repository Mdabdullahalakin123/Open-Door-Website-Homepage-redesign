const BASE = "https://overheaddoorcookinlet.com";
const UP = BASE + "/wp-content/uploads/";

const links = [
  {
    label: "Residential Garage Doors",
    href: `${BASE}/residential-garage-doors/`,
    img: UP + "2023/05/SignatureCarriage-580BNr-jpg.webp",
  },
  {
    label: "Garage Door Service & Repair",
    href: `${BASE}/garage-door-service-repair/`,
    img: UP + "2024/04/ohd-odyssey-1200.webp",
  },
  {
    label: "Commercial Garage Doors",
    href: `${BASE}/commercial-garage-doors/`,
    img: UP + "2023/05/Sectional-Steel-Model-416-3-HIGH-1030x579.webp",
  },
];

const Arrow = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 fill-none stroke-current" strokeWidth="2.5">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

// পেছনের ফাঁপা বড় অক্ষর
const outline = (size, stroke) => ({
  fontSize: size,
  color: "transparent",
  WebkitTextStroke: `2px ${stroke}`,
});

export default function LinkBand() {
  return (
    <section className="relative overflow-hidden bg-neutral-50 py-28 md:py-40">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 select-none">
        <span
          className="absolute left-1/2 top-4 -translate-x-1/2 whitespace-nowrap font-display font-bold uppercase leading-none"
          style={outline("clamp(64px, 13vw, 280px)", "rgba(22,22,22,0.1)")}
        >
          Pioneer Door
        </span>
        <span
          className="absolute -bottom-[0.18em] left-1/2 -translate-x-1/2 whitespace-nowrap font-display font-bold uppercase leading-none"
          style={outline("clamp(72px, 15vw, 320px)", "rgba(239,0,53,0.16)")}
        >
          Garage Doors
        </span>
      </div>

      <span aria-hidden="true" className="absolute left-1/2 top-0 h-1 w-20 -translate-x-1/2 bg-brand" />

      <div className="relative mx-auto grid max-w-[1840px] gap-8 px-6 md:grid-cols-3">
        {links.map((l) => (
          <a
            key={l.label}
            href={l.href}
            className="group block bg-white p-3 shadow-xl shadow-black/10 transition-transform duration-300 hover:-translate-y-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand md:p-4"
          >
            <span className="relative block aspect-[16/10] overflow-hidden bg-neutral-800 md:aspect-[4/3] xl:aspect-[5/4]">
              <img
                src={l.img}
                alt=""
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <span className="absolute inset-0 bg-black/45 transition-colors duration-500 group-hover:bg-black/25" />

              <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 md:p-7">
                <span>
                  <span className="block h-0.5 w-10 bg-brand" />
                  <span className="mt-4 block max-w-[11em] font-display text-[clamp(26px,2.4vw,48px)] font-bold uppercase leading-none text-white">
                    {l.label}
                  </span>
                </span>
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-ink transition-all duration-300 group-hover:translate-x-1 group-hover:bg-brand group-hover:text-white">
                  <Arrow />
                </span>
              </span>
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}