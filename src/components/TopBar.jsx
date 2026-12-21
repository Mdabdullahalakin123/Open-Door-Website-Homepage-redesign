import { site } from '../data/site'

const PhoneIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="mr-1.5 inline h-4 w-4 fill-current">
    <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.6a1 1 0 0 1-.25 1z" />
  </svg>
)

export default function TopBar() {
  return (
    <div className="border-b border-neutral-300 bg-soft text-[18px] font-bold text-400">
      <div className="mx-auto flex max-w-[1160px] flex-wrap justify-center gap-x-7 gap-y-1 px-6 py-2">
        <a href={site.phoneHref}><PhoneIcon />ANCHORAGE – {site.phone}</a>
        <a href={site.phoneHref}><PhoneIcon />EAGLE RIVER/MAT-SU VALLEY – {site.phone}</a>
      </div>
    </div>
  )
}