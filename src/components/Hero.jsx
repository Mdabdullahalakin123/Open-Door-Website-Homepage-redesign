import { useEffect, useRef } from 'react'
import { site } from '../data/site'

const solid =
  'border-2 border-brand bg-brand px-6 py-3.5 text-center font-display text-xl font-bold uppercase tracking-wide text-white hover:border-brand-dark hover:bg-brand-dark'
const outline =
  'border-2 border-white px-6 py-3.5 text-center font-display text-xl font-bold uppercase tracking-wide text-white hover:bg-white hover:text-ink'

export default function Hero() {
  const videoRef = useRef(null)


  useEffect(() => {
    const v = videoRef.current
    if (v) {
      v.muted = true
      v.play().catch(() => {})
    }
  }, [])

  return (
    <section className="relative overflow-hidden bg-charcoal text-white">
      <video
        ref={videoRef}
        className="absolute inset-0 h-full w-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        poster="/videos/hero-poster.jpg"
      >
        <source src="/videos/hero.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-charcoal/70" />

      <div className="relative z-10 mx-auto max-w-[1160px] px-6 py-20 md:py-28">
        <h1 className="max-w-[14em] font-display text-[clamp(44px,6.4vw,76px)] font-bold uppercase leading-[1.05]">
          Garage doors sold, installed and fixed.
        </h1>
        <p className="mt-5 max-w-[30em] text-[19px] text-neutral-200">
          Residential and commercial doors, openers and loading dock equipment,
          with service for every brand across Anchorage and the Mat-Su Valley.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a href={site.phoneHref} className={solid}>Call {site.phone}</a>
          <a href="#offices" className={outline}>Book a service appointment</a>
          <a href="#offices" className={outline}>Get a free quote</a>
        </div>

        <p className="mt-4 text-[15px] text-neutral-300">
          Door stuck open or won’t close?{' '}
          <a href={site.phoneHref} className="font-semibold text-white underline">
            Call now for repair.
          </a>
        </p>
      </div>
    </section>
  )
}