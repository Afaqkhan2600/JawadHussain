import Link from 'next/link';
import { CONTACT, FIRMS } from '@/lib/site';

/** Brand logo for Jawad Hussain: only his name, as a serif wordmark with a
 *  thin gold rule and "Immigration · Accountancy" underneath. No monogram. */
export function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <Link href="/" className="leading-none" aria-label="Jawad Hussain — home">
      <span className={`block font-serif text-2xl font-bold tracking-tight sm:text-[1.7rem] ${dark ? 'text-white' : 'text-ink'}`}>
        Jawad Hussain
      </span>
      <span className="mt-1.5 block h-px w-24 bg-gold" aria-hidden="true" />
      <span className={`mt-1.5 block text-[11px] font-bold uppercase tracking-[0.22em] ${dark ? 'text-gold' : 'text-wine'}`}>
        Immigration · Accountancy
      </span>
    </Link>
  );
}

const NAV = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/immigration', label: 'Immigration' },
  { href: '/accountancy', label: 'Accountancy' },
  { href: '/contact', label: 'Contact' },
];

export function Header() {
  return (
    <header className="sticky top-0 z-50">
      {/* Top bar — address in full, hours, phone */}
      <div className="bg-navy-deep text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-1 px-4 py-2 text-xs font-semibold sm:px-6">
          <span>{CONTACT.addressShort}</span>
          <span className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="hidden sm:inline">{CONTACT.hours}</span>
            <a href={CONTACT.phoneHref} className="font-black text-gold hover:underline">
              {CONTACT.phoneDisplay}
            </a>
          </span>
        </div>
      </div>
      {/* Navbar — wordmark left, clean links, gold underline on hover */}
      <div className="border-b border-line bg-white shadow-[0_1px_12px_rgba(15,36,64,0.08)]">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <Logo />
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="border-b-2 border-transparent px-3 py-2 text-sm font-bold uppercase tracking-wide text-ink hover:border-gold hover:text-navy"
              >
                {item.label}
              </Link>
            ))}
          </nav>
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

export function FirmLink({ firm }: { firm: 'accountancy' | 'law' }) {
  const f = FIRMS[firm];
  return (
    <a href={f.url} target="_blank" rel="noopener noreferrer" className="font-bold underline underline-offset-4 hover:text-gold">
      {f.url.replace('https://', '')}
      {f.comingSoon ? ' — coming soon' : ''}
    </a>
  );
}
