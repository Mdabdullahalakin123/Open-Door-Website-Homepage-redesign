const social = [
  {
    label: 'Facebook',
    href: 'https://www.facebook.com/OverheadDoor/',
    path: 'M22 12a10 10 0 1 0-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.3c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.4 2.9h-2.3v7A10 10 0 0 0 22 12z',
  },
  {
    label: 'X (Twitter)',
    href: 'https://twitter.com/Overhead_Door',
    path: 'M18.2 2.3h3.3l-7.2 8.2 8.5 11.2h-6.7l-5.2-6.8-6 6.8H1.6l7.7-8.8L1.2 2.3H8l4.7 6.2 5.5-6.2zm-1.2 17.4h1.8L7.1 4.2H5.2l11.8 15.5z',
  },
  {
    label: 'YouTube',
    href: 'https://www.youtube.com/user/OverheadDoorCorp',
    path: 'M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2C.5 9.1.5 12 .5 12s0 2.9.5 4.8a3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1c.5-1.9.5-4.8.5-4.8s0-2.9-.5-4.8zM9.7 15.6V8.4l6.2 3.6-6.2 3.6z',
  },
]

export default function Footer() {
  return (
    <footer className="bg-[#0b0b0c] text-neutral-400">
      <div className="mx-auto flex max-w-[1160px] flex-col items-center justify-between gap-6 px-6 py-10 md:flex-row">
        <div className="text-center md:text-left">
          <p className="font-display text-3xl font-bold leading-none text-white">
            PIONEER <span className="text-brand">DOOR</span> Inc.
          </p>
          <p className="mt-1 text-sm">Your Overhead Door Company of Cook Inlet™</p>
        </div>

        <ul className="flex items-center gap-3">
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

      <div className="border-t border-neutral-800">
        <div className="mx-auto flex max-w-[1160px] flex-col items-center justify-between gap-2 px-6 py-5 text-sm md:flex-row">
          <p>
            © {new Date().getFullYear()} Pioneer Door – your Overhead Door Company of Cook Inlet™
          </p>
          <a
            href="https://overheaddoorcookinlet.com/privacy-policy/"
            className="font-nav font-bold uppercase tracking-wide transition-colors duration-200 hover:text-white"
          >
            Privacy policy
          </a>
        </div>
      </div>
    </footer>
  )
}