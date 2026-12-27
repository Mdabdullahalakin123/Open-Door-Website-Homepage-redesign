import { useEffect, useState } from 'react'
import { site } from '../data/site'

// নেভবারের লিংক: বড় স্ক্রিনে হোভারে নিচে লাল দাগ বাঁ থেকে ডানে বেড়ে আসে
const navLink =
  'relative font-nav text-[13.5px] font-bold uppercase tracking-[.1em] text-ink transition-colors duration-200 ' +
  'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand ' +
  'lg:after:absolute lg:after:inset-x-0 lg:after:-bottom-1.5 lg:after:h-0.5 lg:after:origin-left lg:after:scale-x-0 ' +
  'lg:after:bg-brand lg:after:transition-transform lg:after:duration-300 lg:hover:text-brand lg:hover:after:scale-x-100'

const groupHover =
  ' lg:group-hover:text-brand lg:group-hover:after:scale-x-100 lg:group-focus-within:text-brand'

const PhoneIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 fill-current">
    <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.6a1 1 0 0 1-.25 1z" />
  </svg>
)

const Chevron = ({ open }) => (
  <svg
    viewBox="0 0 24 24"
    aria-hidden="true"
    strokeWidth="3"
    className={`h-3.5 w-3.5 fill-none stroke-current transition-transform duration-200 lg:group-hover:rotate-180 lg:group-focus-within:rotate-180 ${
      open ? 'rotate-180 lg:rotate-0' : ''
    }`}
  >
    <path d="M6 9l6 6 6-6" />
  </svg>
)

function NavItem({ item, closeMenu }) {
  const [open, setOpen] = useState(false)

  // main বাটনে চাপলে হোমপেজের নির্দিষ্ট অংশে স্ক্রল (ও দরকারে পণ্যের ট্যাব বদল)
  const goTo = (e) => {
    if (!item.target) return
    e.preventDefault()
    if (item.tab) {
      window.dispatchEvent(new CustomEvent('select-product-tab', { detail: item.tab }))
    }
    setTimeout(() => {
      document.querySelector(item.target)?.scrollIntoView({ behavior: 'smooth' })
    }, 60)
    setOpen(false)
    closeMenu()
  }

  if (!item.children) {
    return (
      <a
        href={item.href}
        onClick={closeMenu}
        className={`${navLink} flex items-center gap-2 border-b border-neutral-200 py-4 lg:border-0 lg:py-2 ${
          item.highlight ? 'text-brand' : ''
        }`}
      >
        {item.label}
        {item.highlight && <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-brand" />}
      </a>
    )
  }

  return (
    <div className="group relative border-b border-neutral-200 lg:border-0">
      {item.target ? (
        // লেখা = স্ক্রল লিংক, পাশের তীর = ড্রপডাউন খোলার বাটন (ফোনে)
        <div className="flex items-center justify-between lg:justify-start lg:gap-1">
          <a
            href={item.target}
            onClick={goTo}
            className={`${navLink} flex-1 py-4 lg:flex-none lg:py-2${groupHover}`}
          >
            {item.label}
          </a>
          <button
            type="button"
            aria-expanded={open}
            aria-label={`${item.label} menu`}
            onClick={() => setOpen(!open)}
            className="flex h-12 w-12 items-center justify-center text-ink transition-colors duration-200 hover:text-brand lg:h-6 lg:w-5 lg:group-hover:text-brand"
          >
            <Chevron open={open} />
          </button>
        </div>
      ) : (
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className={`${navLink} flex w-full items-center justify-between gap-1.5 py-4 lg:w-auto lg:py-2${groupHover}`}
        >
          {item.label}
          <Chevron open={open} />
        </button>
      )}

      {/* ড্রপডাউন: বড় স্ক্রিনে ধীরে ফুটে ওঠে ও সামান্য ওপরে ওঠে, ফোনে অ্যাকর্ডিয়ন */}
      <div
        className={`${open ? 'block' : 'hidden'} pb-2 pl-3 lg:invisible lg:absolute lg:left-0 lg:top-full lg:z-40 lg:block lg:min-w-[280px] lg:translate-y-2 lg:pb-0 lg:pl-0 lg:pt-3 lg:opacity-0 lg:transition-all lg:duration-200 lg:group-hover:visible lg:group-hover:translate-y-0 lg:group-hover:opacity-100 lg:group-focus-within:visible lg:group-focus-within:translate-y-0 lg:group-focus-within:opacity-100`}
      >
        <div className="lg:rounded-xl lg:border lg:border-t-2 lg:border-neutral-200 lg:border-t-brand lg:bg-white lg:p-2.5 lg:shadow-[0_12px_35px_rgba(0,0,0,0.12)]">
          {item.children.map((child) =>
            child.heading ? (
              <p
                key={child.heading}
                className="px-3 pb-1 pt-3 font-nav text-[11px] font-bold uppercase tracking-[.16em] text-neutral-400 first:pt-1"
              >
                {child.heading}
              </p>
            ) : (
              <a
                key={child.label}
                href={child.href}
                onClick={closeMenu}
                className="group/item flex items-center justify-between rounded-lg px-3 py-2.5 font-nav text-[15px] font-medium text-ink transition-colors duration-200 hover:bg-soft hover:text-brand focus-visible:outline-2 focus-visible:outline-brand"
              >
                {child.label.replace(/\s*→$/, '')}
                <span
                  aria-hidden="true"
                  className="hidden -translate-x-1 text-brand opacity-0 transition-all duration-200 group-hover/item:translate-x-0 group-hover/item:opacity-100 lg:inline"
                >
                  →
                </span>
              </a>
            )
          )}
        </div>
      </div>
    </div>
  )
}

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const closeMenu = () => setOpen(false)

  // স্ক্রল শুরু হলে হেডারে ছায়া আসবে
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-50 border-b border-neutral-200 bg-white/95 backdrop-blur transition-shadow duration-300 ${
        scrolled ? 'shadow-md' : 'shadow-none'
      }`}
    >
      <div className="mx-auto flex max-w-[1840px] items-center justify-between gap-6 px-6 py-3">
        <a href="#top" className="block shrink-0" aria-label="Pioneer Door home">
          <img
            src="/images/logo.webp"
            alt="Pioneer Door – Overhead Door Company of Cook Inlet"
            className="h-12 w-auto md:h-14 lg:h-[60px]"
          />
        </a>

        {/* ফোনের হ্যামবার্গার বাটন: চাপলে তিন দাগ ঘুরে X হয় */}
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          className="flex h-11 w-11 items-center justify-center rounded-md border border-neutral-300 transition-colors duration-200 hover:border-ink lg:hidden"
        >
          <span className="relative block h-4 w-5" aria-hidden="true">
            <span
              className={`absolute left-0 h-0.5 w-5 bg-ink transition-all duration-300 ${
                open ? 'top-[7px] rotate-45' : 'top-0'
              }`}
            />
            <span
              className={`absolute left-0 top-[7px] h-0.5 w-5 bg-ink transition-opacity duration-200 ${
                open ? 'opacity-0' : 'opacity-100'
              }`}
            />
            <span
              className={`absolute left-0 h-0.5 w-5 bg-ink transition-all duration-300 ${
                open ? 'top-[7px] -rotate-45' : 'top-[14px]'
              }`}
            />
          </span>
        </button>

        <nav
          id="menu"
          aria-label="Main"
          className={`${open ? 'flex' : 'hidden'} absolute left-0 right-0 top-full z-30 max-h-[80vh] flex-col overflow-y-auto border-b border-neutral-200 bg-white px-6 pb-5 pt-1 shadow-lg lg:static lg:flex lg:max-h-none lg:flex-row lg:items-center lg:gap-7 lg:overflow-visible lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none xl:gap-10`}
        >
          {site.nav.map((item) => (
            <NavItem key={item.label} item={item} closeMenu={closeMenu} />
          ))}

          {/* ফোনের মেনুতে টপ বারের লিংকগুলো */}
          {site.utility.map((u) => (
            <a
              key={u.label}
              href={u.href}
              onClick={closeMenu}
              className={`${navLink} border-b border-neutral-200 py-4 text-neutral-500 lg:hidden`}
            >
              {u.label}
            </a>
          ))}

          {/* ফোনের মেনুতে: নিচের Contact সেকশনে নিয়ে যায় */}
          <a
            href="#contact"
            onClick={closeMenu}
            className="mt-4 border-2 border-brand bg-brand px-5 py-3 text-center font-nav text-sm font-bold uppercase tracking-wide text-white transition-colors duration-200 hover:border-brand-dark hover:bg-brand-dark lg:hidden"
          >
            Contact us
          </a>

          {/* বড় স্ক্রিনে: বিভাজক রেখা ও Call বাটন */}
          <span aria-hidden="true" className="hidden h-7 w-px bg-neutral-300 lg:block" />
          <a
            href={site.phoneHref}
            className="hidden items-center gap-2 border-2 border-brand bg-brand px-5 py-2.5 font-nav text-sm font-bold uppercase tracking-wide text-white transition-colors duration-200 hover:border-brand-dark hover:bg-brand-dark lg:inline-flex"
          >
            <PhoneIcon />
            <span className="xl:hidden">Call now</span>
            <span className="hidden xl:inline">{site.phone}</span>
          </a>
        </nav>
      </div>
    </header>
  )
}