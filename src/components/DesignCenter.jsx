import { useEffect, useState } from 'react'

const DESIGN_URL = 'https://overheaddoor.door-vision.com/'
const UP = 'https://overheaddoorcookinlet.com/wp-content/uploads/'
const LOGO = UP + '2024/08/Overhead-Door-Company-DoorDreamer-logo.webp'

const doors = [
  { name: 'Signature® Carriage', img: UP + '2023/05/SignatureCarriage-580BNr-jpg.webp' },
  { name: 'Modern Aluminum', img: UP + '2023/05/Modern-Aluminum-Model-9920-521-Black-Satin-1030x579.webp' },
  { name: 'Carriage House', img: UP + '2023/05/Carriage-House-Horizontal-Vertical-Overlays-Model-7540-307-Walnut-Plain-Square-1030x579.webp' },
  { name: 'Traditional Steel', img: UP + '2023/05/Traditional-Steel-Long-Panel-Model-1500-181-White-LongWindow-2-1030x579.webp' },
]

const steps = [
  {
    title: 'Add a photo of your home',
    text: 'See the result on your own house, not on a sample picture.',
  },
  {
    title: 'Try different doors',
    text: 'Browse the collection and compare how each style looks on your garage.',
  },
  {
    title: 'Request a quote',
    text: 'Found the one you love? Send it to us and skip the showroom visit.',
  },
]

export default function DesignCenter() {
  const [sel, setSel] = useState(0)
  const [paused, setPaused] = useState(false)

  // অটো বদলাবে (মাউস রাখলে থামবে)
  useEffect(() => {
    if (paused) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = setInterval(() => setSel((s) => (s + 1) % doors.length), 3500)
    return () => clearInterval(id)
  }, [paused])

  return (
    <section id="design-center" className="relative overflow-hidden bg-charcoal text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_90%_15%,rgba(239,0,53,0.28),transparent_45%)]"
      />

      <div className="relative mx-auto grid max-w-[1160px] items-center gap-12 px-6 py-16 md:py-24 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
        {/* বাঁ দিক: লেখা */}
        <div>
          <p className="flex items-center gap-3 font-nav text-sm font-bold uppercase tracking-[.18em] text-white/80">
            <span aria-hidden="true" className="h-0.5 w-10 bg-brand" />
            Online design center
          </p>
          <h2 className="mt-4 font-display text-[clamp(34px,4.8vw,56px)] font-bold uppercase leading-[1.02]">
            See your new door on <span className="text-brand">your own home</span>
          </h2>
          <p className="mt-5 max-w-[34em] text-lg text-white/80">
            Choosing a garage door from a small sample is hard. Test different doors on a
            picture of your house first, then request a quote when you have found the right one.
          </p>

          <ol className="mt-8 border-t border-white/15">
            {steps.map((s, i) => (
              <li key={s.title} className="flex items-start gap-5 border-b border-white/15 py-5">
                <span className="font-display text-4xl font-bold leading-none text-brand">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3 className="font-display text-2xl font-bold leading-tight">{s.title}</h3>
                  <p className="mt-1 text-[15px] text-white/70">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>

          <a
            href={DESIGN_URL}
            className="mt-9 inline-block border-2 border-brand bg-brand px-8 py-4 font-nav text-sm font-bold uppercase tracking-wide text-white transition-colors duration-200 hover:border-white hover:bg-white hover:text-ink"
          >
            Get started here
          </a>
        </div>

        {/* ডান দিক: ডিজাইন টুলের মতো কার্ড */}
        <div
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          className="overflow-hidden rounded-2xl border border-white/10 bg-[#1a1a1b] shadow-2xl"
        >
          <div className="relative aspect-[16/10] bg-neutral-800">
            {doors.map((d, i) => (
              <img
                key={d.name}
                src={d.img}
                alt={i === sel ? `${d.name} garage door` : ''}
                loading="lazy"
                className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
                  i === sel ? 'opacity-100' : 'opacity-0'
                }`}
              />
            ))}

            <div className="absolute left-4 top-4 rounded-lg bg-white px-3 py-2 shadow-lg">
              <img src={LOGO} alt="Overhead Door Company DoorDreamer logo" className="h-7 w-auto" />
            </div>

            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent p-5 pt-20">
              <p className="font-nav text-xs font-bold uppercase tracking-[.18em] text-white/70">
                Sample style
              </p>
              <p className="font-display text-3xl font-bold leading-none">{doors[sel].name}</p>
            </div>
          </div>

          <div className="p-4">
            <div className="grid grid-cols-4 gap-3">
              {doors.map((d, i) => (
                <button
                  key={d.name}
                  type="button"
                  onClick={() => setSel(i)}
                  aria-label={`Show ${d.name}`}
                  aria-pressed={i === sel}
                  className={`relative aspect-[16/10] overflow-hidden rounded-lg ring-2 ring-offset-2 ring-offset-[#1a1a1b] transition-all duration-200 ${
                    i === sel ? 'ring-brand' : 'opacity-60 ring-transparent hover:opacity-100'
                  }`}
                >
                  <img src={d.img} alt="" loading="lazy" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>

            <a
              href={DESIGN_URL}
              className="mt-4 flex items-center justify-between rounded-lg bg-white/5 px-4 py-3 font-nav text-sm font-bold uppercase tracking-wide transition-colors duration-200 hover:bg-brand"
            >
              <span>Try these on your home</span>
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}