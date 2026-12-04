import Link from 'next/link';
import { CONTACT, FIRMS, JAWAD, LANGUAGES } from '@/lib/site';
import { Logo } from './Header';

export function Footer() {
  return (
    <footer className="bg-navy-deep text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
        {/* Brand */}
        <div>
          <Logo dark />
          <p className="mt-4 text-sm leading-relaxed text-white/80">
            {JAWAD.name} {JAWAD.postnominals} — {JAWAD.role} in Barking, London.
            Two practices, one office, one person you deal with from start to finish.
          </p>
          <p className="mt-4 text-xs font-bold uppercase tracking-[0.18em] text-gold">Languages</p>
          <p className="mt-1 text-sm text-white/80">
            {LANGUAGES.map((l) => `${l.name} (${l.native})`).join(' · ')}
          </p>
        </div>

        {/* Explore */}
        <div>
          <p className="text-xs font-black uppercase tracking-[0.18em] text-gold">Explore</p>
          <ul className="mt-4 space-y-2 text-sm font-semibold">
            <li><Link href="/" className="hover:text-gold">Home</Link></li>
            <li><Link href="/about" className="hover:text-gold">About</Link></li>
            <li><Link href="/immigration" className="hover:text-gold">Immigration</Link></li>
            <li><Link href="/accountancy" className="hover:text-gold">Accountancy</Link></li>
            <li><Link href="/contact" className="hover:text-gold">Contact &amp; booking</Link></li>
          </ul>
        </div>

        {/* The two firms */}
        <div>
          <p className="text-xs font-black uppercase tracking-[0.18em] text-gold">The two firms</p>
          <div className="mt-4 space-y-4 text-sm">
            <div>
              <p className="font-black">Suite 17A — {FIRMS.accountancy.name}</p>
              <p className="text-white/70">{FIRMS.accountancy.company} · No. {FIRMS.accountancy.companyNo}</p>
              <a href={FIRMS.accountancy.url} target="_blank" rel="noopener noreferrer" className="font-bold text-gold hover:underline">
                adamfinancialaccountants.co.uk
              </a>
            </div>
            <div>
              <p className="font-black">Suite 17B — {FIRMS.law.name}</p>
              <p className="text-white/70">{FIRMS.law.company} · No. {FIRMS.law.companyNo}</p>
              <a href={FIRMS.law.url} target="_blank" rel="noopener noreferrer" className="font-bold text-gold hover:underline">
                adamlawchambers.co.uk — coming soon
              </a>
              <p className="mt-1">
                <a href={`mailto:${CONTACT.lawEmail}`} className="text-white/80 hover:text-gold">{CONTACT.lawEmail}</a>
              </p>
            </div>
          </div>
        </div>

        {/* Contact */}
        <div>
          <p className="text-xs font-black uppercase tracking-[0.18em] text-gold">Contact</p>
          <address className="mt-4 space-y-2 text-sm not-italic leading-relaxed text-white/80">
            <p>{CONTACT.addressLines[0]}<br />{CONTACT.addressLines[1]}</p>
            <p><a href={CONTACT.phoneHref} className="font-bold text-white hover:text-gold">{CONTACT.phoneDisplay}</a></p>
            <p><a href={`mailto:${CONTACT.email}`} className="font-bold text-white hover:text-gold break-all">{CONTACT.email}</a></p>
            <p><a href={CONTACT.whatsappHref} target="_blank" rel="noopener noreferrer" className="font-bold text-white hover:text-gold">WhatsApp {CONTACT.whatsappDisplay}</a></p>
            <p>{CONTACT.hours}</p>
          </address>
        </div>
      </div>

      <div className="border-t border-white/15">
        <div className="mx-auto flex max-w-7xl flex-wrap items-start justify-between gap-3 px-4 py-5 text-xs leading-relaxed text-white/60 sm:px-6">
          <p>© {new Date().getFullYear()} {JAWAD.name}. All rights reserved.</p>
          <p className="max-w-2xl">
            {JAWAD.name} is an IAA-registered immigration adviser (Level 1 Immigration and Level 1 Asylum
            and Protection, registration {JAWAD.iaaRegistration}). He is an immigration adviser, not a
            solicitor. Nothing on this website is legal advice.
          </p>
        </div>
      </div>
    </footer>
  );
}
