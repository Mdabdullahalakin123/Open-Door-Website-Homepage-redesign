import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { site } from "../data/site";

const social = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/OverheadDoor/",
    path: "M22 12a10 10 0 1 0-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.3c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.4 2.9h-2.3v7A10 10 0 0 0 22 12z",
  },
  {
    label: "X (Twitter)",
    href: "https://twitter.com/Overhead_Door",
    path: "M18.2 2.3h3.3l-7.2 8.2 8.5 11.2h-6.7l-5.2-6.8-6 6.8H1.6l7.7-8.8L1.2 2.3H8l4.7 6.2 5.5-6.2zm-1.2 17.4h1.8L7.1 4.2H5.2l11.8 15.5z",
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/user/OverheadDoorCorp",
    path: "M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2C.5 9.1.5 12 .5 12s0 2.9.5 4.8a3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1c.5-1.9.5-4.8.5-4.8s0-2.9-.5-4.8zM9.7 15.6V8.4l6.2 3.6-6.2 3.6z",
  },
];

const query = (o) => o.address.join(", ");

// ম্যাপের ঠিকানা: চাইলে site.js-এ অফিসের মধ্যে mapSrc দিয়ে নিজের এমবেড লিংক বসানো যায়
const embedUrl = (o) =>
  o.mapSrc || `https://maps.google.com/maps?q=${encodeURIComponent(query(o))}&z=15&output=embed`;
const directionsUrl = (o) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query(o))}`;

const PinIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 fill-brand">
    <path d="M12 2a8 8 0 0 0-8 8c0 5.5 8 12 8 12s8-6.5 8-12a8 8 0 0 0-8-8zm0 11a3 3 0 1 1 0-6 3 3 0 0 1 0 6z" />
  </svg>
);

const PhoneIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 fill-current">
    <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.6a1 1 0 0 1-.25 1z" />
  </svg>
);

const ExpandIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 fill-none stroke-current" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7" />
  </svg>
);

// বড় ম্যাপ (পুরো পর্দার ওপরে)
function MapLightbox({ office, onClose }) {
  const [show, setShow] = useState(false);
  const closeRef = useRef(null);

  useEffect(() => {
    const raf = requestAnimationFrame(() => setShow(true));
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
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
      aria-label={`Map: ${office.name}`}
      onClick={onClose}
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm transition-opacity duration-300 md:p-10 ${
        show ? "opacity-100" : "opacity-0"
      }`}
    >
      <button
        ref={closeRef}
        type="button"
        onClick={onClose}
        aria-label="Close map"
        className="fixed right-4 top-4 z-10 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white transition-colors duration-200 hover:bg-brand md:right-8 md:top-8"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true" className="h-6 w-6 fill-none stroke-current" strokeWidth="2.5">
          <path d="M6 6l12 12M18 6L6 18" />
        </svg>
      </button>

      <div
        onClick={(e) => e.stopPropagation()}
        className={`w-full max-w-[1100px] transition-all duration-300 ${
          show ? "scale-100 opacity-100" : "scale-95 opacity-0"
        }`}
      >
        <div className="overflow-hidden rounded-xl bg-neutral-900 shadow-2xl">
          <iframe
            title={`Map: ${office.name}`}
            src={embedUrl(office)}
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
            className="block h-[min(65vh,620px)] w-full"
          />
        </div>

        <div className="mt-4 flex flex-wrap items-end justify-between gap-4 text-white">
          <div>
            <span className="block h-0.5 w-8 bg-brand" />
            <p className="mt-2 font-display text-[clamp(24px,2vw,38px)] font-bold leading-none">
              {office.name}
            </p>
            <a
              href={directionsUrl(office)}
              target="_blank"
              rel="noreferrer"
              className="mt-2 flex items-start gap-2 text-white/75 transition-colors duration-200 hover:text-white"
            >
              <PinIcon />
              <span>{query(office)}</span>
            </a>
          </div>

          <a
            href={site.phoneHref}
            className="inline-flex items-center gap-2 rounded-full border border-white/30 px-5 py-2.5 font-display text-xl font-bold transition-colors duration-200 hover:border-brand hover:bg-brand"
          >
            <PhoneIcon />
            {site.phone}
          </a>
        </div>
      </div>
    </div>,
    document.body
  );
}

export default function Footer() {
  const [open, setOpen] = useState(null); // কোন অফিসের ম্যাপ খোলা
  const opener = useRef(null);

  const openMap = (i, el) => {
    opener.current = el;
    setOpen(i);
  };
  const closeMap = () => {
    setOpen(null);
    opener.current?.focus?.();
  };

  return (
    <footer className="bg-[#0b0b0c] text-neutral-400">
      <div className="mx-auto grid max-w-[1840px] gap-12 px-6 py-12 lg:grid-cols-[.8fr_1.1fr_1.1fr] lg:gap-14 lg:py-14">
        {/* লোগো ও সোশ্যাল */}
        <div>
          <a href="#top" className="inline-block rounded-lg bg-white p-3" aria-label="Pioneer Door home">
            <img
              src="/images/logo.webp"
              alt="Pioneer Door – Overhead Door Company of Cook Inlet"
              className="h-12 w-auto"
            />
          </a>
          <ul className="mt-6 flex items-center gap-3">
            {social.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-neutral-700 text-neutral-300 transition-colors duration-200 hover:border-brand hover:bg-brand hover:text-white"
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 fill-current">
                    <path d={s.path} />
                  </svg>
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* দুই অফিস: ছোট ম্যাপসহ */}
        {site.offices.map((o, i) => (
          <div key={o.name} className="flex flex-col gap-5 sm:flex-row">
            <button
              type="button"
              onClick={(e) => openMap(i, e.currentTarget)}
              aria-label={`Open map: ${o.name}`}
              className="group relative h-32 w-32 shrink-0 overflow-hidden rounded-lg border border-neutral-800 bg-neutral-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
            >
              {/* বড় ম্যাপের মাঝের অংশ কেটে ছোট ঘরে দেখানো হয় */}
              <iframe
                title=""
                aria-hidden="true"
                tabIndex={-1}
                src={embedUrl(o)}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 grayscale transition duration-500 group-hover:grayscale-0"
              />
              <span className="absolute bottom-1.5 right-1.5 flex h-7 w-7 items-center justify-center rounded-full bg-white text-ink shadow transition-colors duration-200 group-hover:bg-brand group-hover:text-white">
                <ExpandIcon />
              </span>
            </button>

            <div>
              <span className="block h-0.5 w-8 bg-brand" />
              <h3 className="mt-3 font-display text-[clamp(24px,1.8vw,36px)] font-bold leading-none text-white">
                {o.name}
              </h3>
              <a
                href={directionsUrl(o)}
                target="_blank"
                rel="noreferrer"
                className="mt-3 flex items-start gap-2 leading-relaxed transition-colors duration-200 hover:text-white"
              >
                <PinIcon />
                <span>
                  {o.address[0]}
                  <br />
                  {o.address[1]}
                </span>
              </a>
              <a
                href={site.phoneHref}
                className="mt-2 inline-flex items-center gap-2 font-display text-xl font-bold text-white transition-colors duration-200 hover:text-brand"
              >
                <PhoneIcon />
                {site.phone}
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* নিচের সারি */}
      <div className="border-t border-neutral-800">
        <div className="mx-auto flex max-w-[1840px] flex-col items-center justify-between gap-2 px-6 py-6 text-sm md:flex-row">
          <p>© {new Date().getFullYear()} Pioneer Door - your Overhead Door Company of Cook Inlet™</p>
          <a
            href="https://overheaddoorcookinlet.com/privacy-policy/"
            className="font-nav font-bold uppercase tracking-wide transition-colors duration-200 hover:text-white"
          >
            Privacy policy
          </a>
        </div>
      </div>

      {open !== null && <MapLightbox office={site.offices[open]} onClose={closeMap} />}
    </footer>
  );
}