import { content } from "../data/content";

const UP = "https://overheaddoorcookinlet.com/wp-content/uploads/2023/05/";
const IMG1 = UP + "SignatureCarriage-580BNr-jpg.webp";
const IMG2 = UP + "Thermacore-Flush-Panel-Model-5740-195-White-Stockbridge-jpg.webp";

export default function Intro() {
  const b = content.betterDoors;

  // শিরোনামের "Better Service" অংশ লাল ও আলাদা লাইনে
  const i = b.heading.indexOf("Better Service");
  const head = i >= 0 ? b.heading.slice(0, i) : b.heading;
  const accent = i >= 0 ? "Better Service" : "";

  // অনুচ্ছেদের প্রথম বাক্য জোরালো, বাকিটা সাধারণ
  const parts = b.body.split(/(?<=[.!?])\s+/);
  const lead = parts[0];
  const rest = parts.slice(1).join(" ");

  return (
    <div className="relative overflow-hidden bg-neutral-50 py-20 md:py-28">
      {/* ব্লুপ্রিন্টের মতো ম্লান ছক */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "linear-gradient(#161616 1px, transparent 1px), linear-gradient(90deg, #161616 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          WebkitMaskImage: "radial-gradient(ellipse at 72% 50%, #000 10%, transparent 70%)",
          maskImage: "radial-gradient(ellipse at 72% 50%, #000 10%, transparent 70%)",
        }}
      />

      {/* বিশাল ফাঁপা "&" (ডানে, ছবির পেছনে) */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 top-1/2 -translate-y-1/2 select-none font-display font-bold leading-none"
        style={{
          fontSize: "clamp(380px, 52vw, 1100px)",
          color: "transparent",
          WebkitTextStroke: "2px rgba(22,22,22,0.07)",
        }}
      >
        &amp;
      </span>

      {/* নিচের কিনারায় কাটা ফাঁপা অক্ষরের সারি (না চাইলে এই span মুছুন) */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-[0.2em] left-0 select-none whitespace-nowrap font-display font-bold uppercase leading-none"
        style={{
          fontSize: "clamp(120px, 16vw, 340px)",
          color: "transparent",
          WebkitTextStroke: "1.5px rgba(22,22,22,0.12)",
        }}
      >
        Better Doors
      </span>

      <div className="relative mx-auto max-w-[1840px] px-6">
        {/* লেবেল: এক লাইনে, পাশে সরু রেখা */}
        <div className="flex items-center gap-5">
          <span aria-hidden="true" className="h-0.5 w-10 shrink-0 bg-brand" />
          <h3 className="font-nav text-xs font-bold uppercase tracking-[.18em] text-brand-dark md:text-sm">
            {b.subheading}
          </h3>
          <span aria-hidden="true" className="hidden h-px flex-1 bg-neutral-300 md:block" />
        </div>

        <div className="mt-10 grid items-center gap-16 lg:grid-cols-[1.05fr_.95fr] lg:gap-24">
          {/* লেখা */}
          <div>
            <h2 className="font-display text-[clamp(44px,6vw,112px)] font-bold uppercase leading-[.92] tracking-tight">
              {head}
              {accent && <span className="block text-brand">{accent}</span>}
            </h2>

            <div className="mt-10 max-w-[38em]">
              <span aria-hidden="true" className="block h-0.5 w-16 bg-ink" />
              <p className="mt-6 text-xl font-medium leading-9 text-ink">{lead}</p>
              {rest && <p className="mt-4 text-lg leading-8 text-neutral-600">{rest}</p>}
            </div>
          </div>

          {/* ছবির কোলাজ */}
          <div className="relative mx-auto w-full max-w-[760px] pb-4 pr-4 pt-4 lg:mx-0 lg:max-w-none">
            {/* বড় ছবি + লাল আউটলাইন ফ্রেম */}
            <div className="relative ml-auto w-[88%]">
              <div
                aria-hidden="true"
                className="absolute -right-4 -top-4 h-full w-full rounded-xl border-2 border-brand/60"
              />
              <div className="group relative overflow-hidden rounded-xl shadow-xl shadow-black/10">
                <img
                  src={IMG1}
                  alt="Signature® Carriage Collection Garage Doors"
                  className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </div>

            {/* ছোট ছবি: বাঁ নিচে, বড়টার কোণে ওভারল্যাপ */}
            <div className="group relative -mt-16 w-[62%] overflow-hidden rounded-xl border-4 border-white shadow-2xl shadow-black/20 md:-mt-24">
              <img
                src={IMG2}
                alt="Thermacore® Insulated Garage Doors"
                className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}