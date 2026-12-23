import { useState } from "react";
import { site } from "../data/site";

const linkClass =
  "font-display text-base font-bold uppercase tracking-wider transition-colors duration-200 hover:text-brand";

function NavItem({ item, closeMenu }) {
  const [open, setOpen] = useState(false);

  if (!item.children) {
    return (
      <a
        href={item.href}
        onClick={closeMenu}
        className={`${linkClass} border-b border-neutral-300 py-3.5 lg:border-0 lg:py-0`}
      >
        {item.label}
      </a>
    );
  }

  return (
    <div className="group relative border-b border-neutral-300 lg:border-0">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className={`${linkClass} flex w-full items-center justify-between gap-1.5 py-3.5 lg:w-auto lg:py-0`}
      >
        {item.label}
        <span
          aria-hidden="true"
          className={`text-[10px] transition-transform ${open ? "rotate-180" : ""}`}
        >
          ▼
        </span>
      </button>

      <div
        className={`${open ? "block" : "hidden"} pb-2 pl-4 lg:absolute lg:left-0 lg:top-full lg:z-20 lg:hidden lg:min-w-[270px] lg:pb-0 lg:pl-0 lg:pt-2 lg:group-focus-within:block lg:group-hover:block`}
      >
        <div className="lg:rounded-xl lg:border lg:border-neutral-200 lg:bg-white lg:p-2 lg:shadow-lg">
          {item.children.map((child) => (
            <a
              key={child.label}
              href={child.href}
              onClick={closeMenu}
              className="block rounded-lg px-3 py-2.5 text-[15px] font-medium transition-colors duration-200 hover:bg-gray-200 hover:text-black"
            >
              {child.label}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
export default function Header() {
  const [open, setOpen] = useState(false);
  const closeMenu = () => setOpen(false);

  return (
    <header className="relative border-b border-neutral-300 bg-white">
      <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-5 px-6 py-3.5">
        <a href="#top" className="block shrink-0">
          <img
            src="/images/logo.webp"
            alt="Pioneer Door – Overhead Door Company of Cook Inlet"
            className="h-14 w-auto sm:h-[80px]"
          />
        </a>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="menu"
          className="border-2 border-ink px-3.5 py-2 font-display text-base font-bold uppercase tracking-wider lg:hidden"
        >
          {open ? "Close" : "Menu"}
        </button>

        <nav
          id="menu"
          aria-label="Main"
          className={`${open ? "flex" : "hidden"} absolute left-0 right-0 top-full z-30 max-h-[80vh] flex-col overflow-y-auto border-b border-neutral-300 bg-white px-6 pb-5 pt-2 lg:static lg:flex lg:max-h-none lg:flex-row lg:items-center lg:gap-5 lg:overflow-visible lg:border-0 lg:p-0`}
        >
          {site.nav.map((item) => (
            <NavItem key={item.label} item={item} closeMenu={closeMenu} />
          ))}
          <a
            href="#hero-form"
            onClick={closeMenu}
            className="mt-3 border-2 border-brand bg-brand px-3.5 py-2.5 text-center font-display text-[15px] font-bold uppercase tracking-wider text-white transition-colors duration-200 hover:border-brand-dark hover:bg-brand-dark lg:mt-0 lg:py-1.5"
          >
            Contact us!
          </a>
        </nav>
      </div>
    </header>
  );
}
