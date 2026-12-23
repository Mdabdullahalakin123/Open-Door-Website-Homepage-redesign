import { useEffect, useRef, useState } from 'react'
import { site } from '../data/site'

const solid =
  'border-2 border-brand bg-brand px-6 py-3.5 text-center font-nav text-sm font-bold uppercase tracking-wide text-white transition-colors duration-200 hover:border-brand-dark hover:bg-brand-dark'
const outline =
  'border-2 border-white/80 px-6 py-3.5 text-center font-nav text-sm font-bold uppercase tracking-wide text-white transition-colors duration-200 hover:bg-white hover:text-ink'
const field =
  'w-full rounded-lg border border-white/30 bg-black/25 px-4 py-3 text-[15px] text-white placeholder:text-white/70 transition-colors duration-200 focus:border-white focus:bg-black/40 focus:outline-none'

const types = [
  { key: 'quote', label: 'Free quote' },
  { key: 'service', label: 'Book service' },
  { key: 'question', label: 'Question' },
]

export default function Hero() {
  const videoRef = useRef(null)
  const [type, setType] = useState('quote')
  const [sent, setSent] = useState(false)

  // React-এ muted ঠিকমতো সেট না হলে ব্রাউজার অটোপ্লে আটকে দেয়
  useEffect(() => {
    const v = videoRef.current
    if (v) {
      v.muted = true
      v.play().catch(() => {})
    }
  }, [])

  const focusName = () =>
    setTimeout(() => document.getElementById('hf-name')?.focus({ preventScroll: true }), 300)

  // নেভবারের Contact us চাপলে ফর্মের প্রথম ঘরে কার্সার যাবে
  useEffect(() => {
    const onHash = () => {
      if (window.location.hash === '#hero-form') focusName()
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  const choose = (key) => {
    setType(key)
    setSent(false)
    focusName()
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.currentTarget))
    // TODO: এখানে আসল সার্ভার বা ফর্ম-সার্ভিসে ডেটা পাঠাতে হবে।
    console.log('Hero form:', { type, ...data })
    setSent(true)
  }

  return (
    <section className="relative flex min-h-[calc(100svh-8rem)] items-end overflow-hidden bg-charcoal text-white">
      <video
        ref={videoRef}
        className="absolute inset-0 h-full w-full object-cover object-center"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        poster="/videos/hero-poster.jpg"
      >
        <source src="/videos/hero.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-black/10" />

      <div className="relative z-10 mx-auto grid w-full max-w-[1840px] gap-6 px-6 pb-8 pt-16 lg:grid-cols-[1.2fr_.8fr] lg:items-end lg:gap-10 lg:pb-12">
        {/* বাঁ দিক: কাচের কার্ড */}
        <div className="rounded-2xl border border-white/20 bg-black/30 p-6 shadow-2xl backdrop-blur-sm md:p-9">
          <h1 className="font-display text-[clamp(34px,4.6vw,60px)] font-bold uppercase leading-[1.02]">
            Garage doors sold, installed and fixed.
          </h1>
          <p className="mt-4 max-w-[32em] text-lg text-white/85">
            Residential and commercial doors, openers and loading dock equipment, with
            service for every brand across Anchorage and the Mat-Su Valley.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <a href={site.phoneHref} className={solid}>Call {site.phone}</a>
            <a href="#hero-form" onClick={() => choose('service')} className={outline}>
              Book a service appointment
            </a>
            <a href="#hero-form" onClick={() => choose('quote')} className={outline}>
              Get a free quote
            </a>
          </div>

          <p className="mt-4 text-[15px] text-white/75">
            Door stuck open or won’t close?{' '}
            <a href={site.phoneHref} className="font-semibold text-white underline">
              Call now for repair.
            </a>
          </p>
        </div>

        {/* ডান দিক: কাচের ফর্ম */}
        <aside
          id="hero-form"
          className="scroll-mt-4 rounded-2xl border border-white/30 bg-white/15 p-6 shadow-2xl backdrop-blur-xl md:p-8"
        >
          {sent ? (
            <div className="flex min-h-[380px] flex-col items-center justify-center text-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-brand">
                <svg viewBox="0 0 24 24" aria-hidden="true" className="h-7 w-7 fill-none stroke-white" strokeWidth="3">
                  <path d="M5 12l5 5 9-10" />
                </svg>
              </span>
              <h2 className="mt-4 font-display text-3xl font-bold">Thank you!</h2>
              <p className="mt-2 text-white/85">We’ve received your message and will get back to you soon.</p>
              <button type="button" onClick={() => setSent(false)} className={`${outline} mt-6`}>
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="grid gap-3">
              <div>
                <h2 className="font-display text-3xl font-bold uppercase leading-none">Contact us</h2>
                <p className="mt-1.5 text-sm text-white/80">
                  Get a free estimate, ask a question, or book a service.
                </p>
              </div>

              <div role="radiogroup" aria-label="What do you need?" className="flex flex-wrap gap-2">
                {types.map((t) => (
                  <button
                    key={t.key}
                    type="button"
                    role="radio"
                    aria-checked={type === t.key}
                    onClick={() => setType(t.key)}
                    className={`rounded-full border px-4 py-1.5 font-nav text-xs font-bold uppercase tracking-wide transition-colors duration-200 ${
                      type === t.key
                        ? 'border-brand bg-brand text-white'
                        : 'border-white/40 text-white hover:bg-white/20'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label htmlFor="hf-name" className="sr-only">Name</label>
                  <input id="hf-name" name="name" type="text" required autoComplete="name" placeholder="Name" className={field} />
                </div>
                <div>
                  <label htmlFor="hf-phone" className="sr-only">Phone number</label>
                  <input id="hf-phone" name="phone" type="tel" required autoComplete="tel" placeholder="Phone number" className={field} />
                </div>
                <div>
                  <label htmlFor="hf-email" className="sr-only">Email address</label>
                  <input id="hf-email" name="email" type="email" required autoComplete="email" placeholder="Email address" className={field} />
                </div>
                <div>
                  <label htmlFor="hf-zip" className="sr-only">ZIP code</label>
                  <input id="hf-zip" name="zip" type="text" inputMode="numeric" autoComplete="postal-code" placeholder="ZIP code" className={field} />
                </div>
              </div>

              <div>
                <label htmlFor="hf-msg" className="sr-only">How can we help?</label>
                <textarea id="hf-msg" name="message" rows={3} required placeholder="How can we help?" className={`${field} resize-none`} />
              </div>

              <button type="submit" className={`${solid} w-full`}>Submit form</button>
            </form>
          )}
        </aside>
      </div>
    </section>
  )
}