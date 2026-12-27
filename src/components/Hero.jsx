import { useEffect, useRef, useState } from 'react'
import { site } from '../data/site'

const solid =
  'border-2 border-brand bg-brand px-6 py-3 text-center font-nav text-sm font-bold uppercase tracking-wide text-white transition-colors duration-200 hover:border-brand-dark hover:bg-brand-dark'
const outline =
  'border-2 border-white/80 px-6 py-3 text-center font-nav text-sm font-bold uppercase tracking-wide text-white transition-colors duration-200 hover:bg-white hover:text-ink'
const field =
  'w-full rounded-lg border border-white/30 bg-black/25 px-4 py-2.5 text-[15px] text-white placeholder:text-white/70 transition-colors duration-200 focus:border-white focus:bg-black/40 focus:outline-none'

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

  // বড় স্ক্রিনে হিরোর ফর্ম, ছোট স্ক্রিনে নিচের Contact সেকশন
  const chooseService = (e) => {
    if (window.matchMedia('(min-width: 1024px)').matches) {
      setType('service')
      setSent(false)
      focusName()
    } else {
      e.preventDefault()
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.currentTarget))
    // TODO: এখানে আসল সার্ভার বা ফর্ম-সার্ভিসে ডেটা পাঠাতে হবে।
    console.log('Hero form:', { type, ...data })
    setSent(true)
  }

  return (
    <section className="bg-charcoal text-white">
      <div className="relative w-full">
        {/* ভিডিও: ফোনে সবার ওপরে ফ্রেমে, বড় স্ক্রিনে পুরো প্রস্থে ব্যাকগ্রাউন্ড */}
        <div className="relative aspect-video w-full overflow-hidden lg:min-h-[620px] max-lg:mx-auto max-lg:mt-5 max-lg:w-[calc(100%-2.5rem)] max-lg:rounded-2xl max-lg:border max-lg:border-white/20 max-lg:shadow-2xl">
          <video
            ref={videoRef}
            className="h-full w-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            poster="/videos/hero-poster.jpg"
          >
            <source src="/videos/hero.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/15 to-black/10 max-lg:hidden" />
        </div>

        {/* কার্ড ও ফর্ম: ফোনে ভিডিওর নিচে, বড় স্ক্রিনে ভিডিওর ওপর */}
        <div className="relative z-10 px-5 pb-8 pt-7 lg:absolute lg:inset-x-0 lg:top-0 lg:flex lg:h-[min(100%,calc(100svh_-_7.5rem))] lg:px-[4%] lg:pb-0 lg:pt-0">
          <div className="grid w-full gap-5 lg:my-auto lg:grid-cols-[1.15fr_.85fr] lg:items-center lg:gap-8">
            {/* বাঁ দিক: কাচের কার্ড (ফোনে বাক্স ছাড়া) */}
            <div className="rounded-2xl border border-white/20 bg-black/30 p-5 shadow-2xl backdrop-blur-md lg:self-center lg:p-7 max-lg:border-0 max-lg:bg-transparent max-lg:p-0 max-lg:text-center max-lg:shadow-none">
              <h1 className="font-display text-[clamp(28px,3.2vw,50px)] font-bold uppercase leading-[1.02] max-lg:text-[clamp(32px,9vw,44px)]">
                Garage doors sold, installed and fixed.
              </h1>
              <p className="mt-3 max-w-[32em] text-base text-white/85 lg:text-lg max-lg:mx-auto">
                Residential and commercial doors, openers and loading dock equipment, with
                service for every brand across Anchorage and the Mat-Su Valley.
              </p>

              <div className="mt-5 flex flex-wrap gap-3 max-sm:flex-col max-lg:justify-center">
                <a href={site.phoneHref} className={solid}>Call {site.phone}</a>
                <a href="#hero-form" onClick={chooseService} className={outline}>
                  Book a service appointment
                </a>
              </div>

              <p className="mt-4 text-[15px] text-white/75">
                Door stuck open or won’t close?{' '}
                <a href={site.phoneHref} className="font-semibold text-white underline">
                  Call now for repair.
                </a>
              </p>
            </div>

            {/* ডান দিক: কাচের ফর্ম (শুধু বড় স্ক্রিনে) */}
            <aside
              id="hero-form"
              className="hidden scroll-mt-4 rounded-2xl border border-white/30 bg-white/15 p-5 shadow-2xl backdrop-blur-xl lg:block lg:p-6"
            >
              {sent ? (
                <div className="flex min-h-[320px] flex-col items-center justify-center text-center">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-brand">
                    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-7 w-7 fill-none stroke-white" strokeWidth="3">
                      <path d="M5 12l5 5 9-10" />
                    </svg>
                  </span>
                  <h2 className="mt-4 font-display text-3xl font-bold">Thank you!</h2>
                  <p className="mt-2 text-white/85">We’ve received your message and will get back to you soon.</p>
                  <button type="button" onClick={() => setSent(false)} className={`${outline} mt-5`}>
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="grid gap-2.5">
                  <div>
                    <h2 className="font-display text-2xl font-bold uppercase leading-none lg:text-3xl">
                      Contact us
                    </h2>
                    <p className="mt-1 text-sm text-white/80">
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

                  <div className="grid gap-2.5 sm:grid-cols-2">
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
                    <textarea id="hf-msg" name="message" rows={2} required placeholder="How can we help?" className={`${field} resize-none`} />
                  </div>

                  <button type="submit" className={`${solid} w-full`}>Submit form</button>
                </form>
              )}
            </aside>
          </div>
        </div>
      </div>
    </section>
  )
}