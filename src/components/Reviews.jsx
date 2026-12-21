import { useEffect, useRef, useState } from 'react'
import { reviews, reviewUrl } from '../data/reviews'

const GAP = 24 // কার্ডের মাঝের ফাঁক (px)
const INTERVAL = 5000 // অটো স্লাইডের সময় (মিলিসেকেন্ড)

const Star = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 fill-[#fbbc04]">
    <path d="M12 2l3 6.9 7.5.7-5.7 4.9 1.7 7.3L12 17.8 5.5 21.8l1.7-7.3L1.5 9.6l7.5-.7z" />
  </svg>
)

const Stars = () => (
  <div className="flex gap-0.5" role="img" aria-label="5 out of 5 stars">
    {[0, 1, 2, 3, 4].map((i) => (
      <Star key={i} />
    ))}
  </div>
)

const GBadge = () => (
  <span
    aria-hidden="true"
    className="flex h-8 w-8 items-center justify-center rounded-full bg-neutral-100 font-nav text-base font-black text-[#4285F4]"
  >
    G
  </span>
)

export default function Reviews() {
  const [paused, setPaused] = useState(false)
  const scroller = useRef(null)

  const slideNext = () => {
    const el = scroller.current
    const first = el && el.firstElementChild
    if (!first) return
    const cardW = first.offsetWidth + GAP
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 5
    if (atEnd) el.scrollTo({ left: 0, behavior: 'smooth' })
    else el.scrollBy({ left: cardW, behavior: 'smooth' })
  }

  useEffect(() => {
    if (paused) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = setInterval(slideNext, INTERVAL)
    return () => clearInterval(id)
  }, [paused])

  return (
    <section id="reviews" className="bg-soft py-16 md:py-24">
      <div className="mx-auto max-w-[1160px] px-6">
        <div className="mx-auto max-w-[40em] text-center">
          <p className="font-nav text-sm font-bold uppercase tracking-[.18em] text-brand">
            Testimonials
          </p>
          <h2 className="mt-3 font-display text-[clamp(32px,4.4vw,46px)] font-bold uppercase leading-[1.05]">
            Customer reviews
          </h2>
          <div className="mx-auto mt-4 h-1 w-16 bg-brand" />
          <div className="mt-5 flex items-center justify-center gap-3">
            <Stars />
            <span className="font-nav text-sm font-bold uppercase tracking-wide text-neutral-700">
              5-star reviews on Google
            </span>
          </div>
        </div>

        <div
          ref={scroller}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
          onTouchStart={() => setPaused(true)}
          onTouchEnd={() => setPaused(false)}
          className="mt-12 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {reviews.map((r) => (
            <article
              key={r.name}
              className="flex w-[88%] shrink-0 snap-start flex-col rounded-2xl border-t-4 border-brand bg-white p-6 shadow-sm sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"
            >
              <div className="flex items-center justify-between">
                <Stars />
                <GBadge />
              </div>
              <p className="mt-4 flex-1 text-[16px] leading-relaxed text-neutral-700">{r.text}</p>
              <div className="mt-5 border-t border-neutral-200 pt-4">
                <h3 className="font-display text-xl font-bold leading-none">{r.name}</h3>
                <p className="mt-1 text-sm text-neutral-500">{r.date} · Posted on Google</p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 text-center">
          <a
            href={reviewUrl}
            className="inline-block border-2 border-brand bg-brand px-8 py-3.5 font-nav text-sm font-bold uppercase tracking-wide text-white transition-colors duration-200 hover:border-brand-dark hover:bg-brand-dark"
          >
            Leave a review!
          </a>
        </div>
      </div>
    </section>
  )
}