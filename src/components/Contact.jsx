import { useState } from 'react'
import { site } from '../data/site'

const field =
  'w-full rounded border border-neutral-500 bg-white px-4 py-3 text-[15px] text-ink placeholder:text-neutral-500 transition-colors duration-200 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20'

export default function Contact() {
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.currentTarget))
    // TODO: এখানে আসল সার্ভার বা ইমেইল সার্ভিসে ডেটা পাঠাতে হবে।
    console.log('Contact form:', data)
    setSent(true)
  }

  return (
    <section id="contact" className="bg-white py-16 md:py-24 lg:hidden">
      <div className="mx-auto grid max-w-[1160px] gap-12 px-6 lg:grid-cols-[.8fr_1.2fr] lg:gap-16">
        {/* বাঁ দিক: অফিসের তথ্য */}
        <div>
          <p className="font-nav text-sm font-bold uppercase tracking-[.18em] text-brand">
            Contact
          </p>
          <h2 className="mt-3 font-display text-[clamp(32px,4.4vw,46px)] font-bold uppercase leading-[1.05]">
            Contact us
          </h2>
          <div className="mt-4 h-1 w-16 bg-brand" />
          <p className="mt-5 text-neutral-600">
            Questions about a door, an opener or a repair? Send us a message or give us a call.
          </p>

          <div className="mt-8 border-t border-neutral-300">
            {site.offices.map((o) => (
              <div key={o.name} className="border-b border-neutral-300 py-5">
                <h3 className="font-display text-2xl font-bold leading-tight">{o.name}</h3>
                <address className="mt-1 not-italic text-neutral-600">
                  {o.address[0]}, {o.address[1]}
                </address>
                <a
                  href={site.phoneHref}
                  className="mt-1 inline-block font-display text-2xl font-bold text-brand transition-colors duration-200 hover:text-brand-dark"
                >
                  {site.phone}
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* ডান দিক: ফর্ম */}
        <div className="rounded-2xl border border-neutral-300 bg-soft p-6 md:p-9">
          {sent ? (
            <div className="flex min-h-[360px] flex-col items-center justify-center text-center">
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-brand text-white">
                <svg viewBox="0 0 24 24" aria-hidden="true" className="h-8 w-8 fill-none stroke-current" strokeWidth="3">
                  <path d="M5 12l5 5 9-10" />
                </svg>
              </span>
              <h3 className="mt-5 font-display text-3xl font-bold">Thank you!</h3>
              <p className="mt-2 max-w-[24em] text-neutral-600">
                Your message has been sent. We will get back to you as soon as we can.
              </p>
              <button
                type="button"
                onClick={() => setSent(false)}
                className="mt-6 border-2 border-ink px-6 py-3 font-nav text-sm font-bold uppercase tracking-wide transition-colors duration-200 hover:border-brand hover:text-brand"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="grid gap-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="sr-only">Name</label>
                  <input id="name" name="name" type="text" required autoComplete="name" placeholder="Name:" className={field} />
                </div>
                <div>
                  <label htmlFor="phone" className="sr-only">Phone number</label>
                  <input id="phone" name="phone" type="tel" required autoComplete="tel" placeholder="Phone number:" className={field} />
                </div>
                <div>
                  <label htmlFor="email" className="sr-only">Email address</label>
                  <input id="email" name="email" type="email" required autoComplete="email" placeholder="Email address:" className={field} />
                </div>
                <div>
                  <label htmlFor="zip" className="sr-only">ZIP code</label>
                  <input id="zip" name="zip" type="text" inputMode="numeric" autoComplete="postal-code" placeholder="ZIP code:" className={field} />
                </div>
              </div>

              <div>
                <label htmlFor="message" className="sr-only">How can we help?</label>
                <textarea id="message" name="message" rows={6} required placeholder="How can we help?" className={`${field} resize-y`} />
              </div>

              <button
                type="submit"
                className="justify-self-start border-2 border-brand bg-brand px-9 py-3.5 font-nav text-sm font-bold uppercase tracking-wide text-white transition-colors duration-200 hover:border-brand-dark hover:bg-brand-dark"
              >
                Submit form
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}