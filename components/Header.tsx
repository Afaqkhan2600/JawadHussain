import Link from 'next/link';
import { CONTACT } from '@/lib/site';

/** Brand logo for Jawad Hussain: only his name, as a serif wordmark with
 *  his titles underneath. No monogram. */
export function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <Link href="/" className="leading-none" aria-label="Jawad Hussain — home">
      <span className={`block font-serif text-2xl font-bold tracking-tight sm:text-[1.7rem] ${dark ? 'text-white' : 'text-ink'}`}>
        Jawad Hussain
      </span>
      <span className={`mt-1.5 block text-[11px] font-bold uppercase tracking-[0.22em] ${dark ? 'text-gold' : 'text-wine'}`}>
        Immigration Lawyer · Accountant
      </span>
    </Link>
  );
}

/* Single-page site — the nav links are anchors to the sections on the page. */
const NAV = [
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
];

export function Header() {
  return (
    <header>
      {/* Top bar — burgundy, address in full, hours, phone */}
      <div className="bg-wine text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-1 px-4 py-2 text-xs font-semibold sm:px-6">
          <span>{CONTACT.addressShort}</span>
          <span className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="hidden sm:inline">{CONTACT.hoursShort}</span>
            <a href={CONTACT.phoneHref} className="font-black text-white hover:underline">
              {CONTACT.phoneDisplay}
            </a>
          </span>
        </div>
      </div>
      {/* Navbar — wordmark left, clean anchor links, call on the right */}
      <div className="border-b-2 border-wine bg-white/95 shadow-[0_1px_12px_rgba(15,36,64,0.08)] backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
          <Logo />
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="border-b-2 border-transparent px-3 py-2 text-sm font-bold uppercase tracking-wide text-ink transition-colors hover:border-gold hover:text-navy"
              >
                {item.label}
              </Link>
            ))}
            <a
              href={CONTACT.phoneHref}
              className="ml-3 text-sm font-black uppercase tracking-wide text-ink hover:text-wine"
            >
              Call
            </a>
          </nav>
          <a
            href={CONTACT.phoneHref}
            className="bg-wine px-4 py-2.5 text-sm font-black uppercase tracking-wide text-white shadow-[3px_3px_0_#1a1a1a] hover:bg-wine-deep lg:hidden"
          >
            Call
          </a>
        </div>
        <nav className="flex flex-wrap items-center gap-x-1 gap-y-0 border-t border-line px-4 py-1 lg:hidden" aria-label="Main mobile">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="px-3 py-2 text-xs font-bold uppercase tracking-wide text-ink hover:text-navy"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
