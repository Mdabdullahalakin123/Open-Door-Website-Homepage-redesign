
import { site } from '../data/site'

const PhoneIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 fill-current">
    <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.6a1 1 0 0 1-.25 1z" />
  </svg>
)

const MapPinIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 fill-current">
    <path d="M12 2a8 8 0 0 0-8 8c0 5.5 8 12 8 12s8-6.5 8-12a8 8 0 0 0-8-8zm0 11a3 3 0 1 1 0-6 3 3 0 0 1 0 6z" />
  </svg>
)

export default function TopBar() {
  return (
    <div className="bg-charcoal text-[13px] text-white">
      <div className="mx-auto flex max-w-[1840px] items-center justify-between gap-4 px-6 py-2">

        <div className="flex items-center gap-2 font-nav font-semibold">

          {/* Location */}
          <span className="flex items-center gap-2 text-white/60">
            <span className="text-brand">
              <MapPinIcon />
            </span>
            <span className="hidden sm:inline">
              Anchorage &amp; Mat-Su Valley
            </span>
          </span>

          <span aria-hidden="true" className="hidden text-white/30 sm:inline">
            |
          </span>

          {/* Phone */}
          <a
            href={site.phoneHref}
            className="group flex items-center gap-2"
          >
            <span className="text-brand">
              <PhoneIcon />
            </span>
            <span className="text-white transition-colors duration-200 group-hover:text-brand">
              {site.phone}
            </span>
          </a>

        </div>

        <nav aria-label="Secondary" className="hidden items-center gap-6 md:flex">
          {site.utility.map((u) => (
            <a
              key={u.label}
              href={u.href}
              className="font-nav text-xs font-bold uppercase tracking-[.12em] text-white/75 transition-colors duration-200 hover:text-white"
            >
              {u.label}
            </a>
          ))}
        </nav>

      </div>
    </div>
  )
}
