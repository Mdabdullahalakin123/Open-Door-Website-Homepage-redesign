import { content } from "../data/content";
import SectionHead from "./SectionHead";

const TRUCK = "https://overheaddoorcookinlet.com/wp-content/uploads/2023/05/ohd-truck.webp";

// পুরোনো ফিল্মের দানাদার আভা
const GRAIN =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='220' height='220'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>\")";

// "100 years of service" থেকে প্রথম শব্দ (100) বড় করে, বাকিটা ছোট করে দেখানো
function Seal({ num, rest }) {
  return (
    <div className="relative flex h-32 w-32 items-center justify-center md:h-40 md:w-40">
      {/* ঘুরন্ত দাগের বৃত্ত */}
      <span
        aria-hidden="true"
        className="absolute inset-0 rounded-full border-2 border-dashed border-brand motion-safe:animate-[spin_40s_linear_infinite]"
      />
      {/* সাদা থালা */}
      <span
        aria-hidden="true"
        className="absolute inset-[7%] rounded-full bg-white shadow-[0_10px_30px_rgba(0,0,0,0.22)]"
      />
      {/* লাল সিল (একরঙা) */}
      <div className="relative flex h-[76%] w-[76%] flex-col items-center justify-center rounded-full bg-brand text-center text-white">
        <span className="font-display text-[46px] font-bold leading-none md:text-[60px]">{num}</span>
        <span className="mt-1 max-w-[7em] font-nav text-[8px] font-bold uppercase leading-tight tracking-[.12em] md:text-[10px]">
          {rest}
        </span>
      </div>
    </div>
  );
}

export default function WhyChooseUs() {
  const w = content.why;
  const [num, ...restWords] = w.badge.split(" ");
  const rest = restWords.join(" ");

  return (
    <section id="why" className="relative overflow-hidden bg-white">
      <div className="grid lg:grid-cols-[1.05fr_.95fr]">
        {/* বাঁ দিক: ছবি (স্ক্রিনের কিনারা পর্যন্ত, ডান কিনারা তেরছা) */}
        <div className="relative min-h-[340px] md:min-h-[520px] lg:min-h-[680px]">
          <div className="absolute inset-0 overflow-hidden bg-neutral-900 lg:[clip-path:polygon(0_0,100%_0,93%_100%,0_100%)]">
            <img
              src={TRUCK}
              alt="Overhead Door Company™ Vintage Truck"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover grayscale contrast-110"
            />
            {/* হালকা একরঙা লালচে ছোঁয়া (না চাইলে এই div-টা মুছুন) */}
            <div className="absolute inset-0 bg-brand opacity-[0.15] mix-blend-multiply" />
            {/* ফিল্মের দানা (না চাইলে এই div-টা মুছুন) */}
            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-[0.14] mix-blend-overlay"
              style={{ backgroundImage: GRAIN }}
            />
          </div>

          {/* হাইলাইট: 100 years of service (তেরছা রেখার ওপর) */}
          <div className="absolute -bottom-16 left-6 z-10 lg:bottom-auto lg:left-auto lg:right-[3.5%] lg:top-1/2 lg:-translate-y-1/2 lg:translate-x-1/2">
            <Seal num={num} rest={rest} />
          </div>
        </div>

        {/* ডান দিক: লেখা */}
        <div className="relative overflow-hidden px-6 pb-16 pt-24 md:px-12 lg:py-28 lg:pl-24 lg:pr-[6%]">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-6 right-2 select-none font-display font-bold leading-none"
            style={{
              fontSize: "clamp(180px, 24vw, 460px)",
              color: "transparent",
              WebkitTextStroke: "2px rgba(22,22,22,0.07)",
            }}
          >
            {num}
          </span>

          <div className="relative">
            <SectionHead title={w.heading} accent="Choose Us" />

            <div aria-hidden="true" className="mt-8 flex items-center gap-3">
              <span className="h-px w-16 bg-brand" />
              <span className="h-px flex-1 bg-neutral-300" />
            </div>

            <p className="mt-8 max-w-[34em] text-xl font-medium leading-8 text-ink">{w.body1}</p>
            <p className="mt-5 max-w-[34em] leading-8 text-neutral-600">{w.body2}</p>
          </div>
        </div>
      </div>
    </section>
  );
}