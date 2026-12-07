import Link from 'next/link';
import { CONTACT, JAWAD, LANGUAGES } from '@/lib/site';
import { Logo } from './Header';

/** The full footer Jawad liked — navy, four columns, filled with relevant
 *  stuff about Jawad only (no firms, no services). */
export function Footer() {
  return (
    <footer className="bg-wine text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
        {/* Brand */}
        <div>
          <Logo dark />
          <p className="mt-4 text-sm leading-relaxed text-white/80">
            {JAWAD.name} {JAWAD.postnominals} — {JAWAD.role} in Barking, London.
            One person you deal with from start to finish.
          </p>
          <p className="mt-4 text-xs font-bold uppercase tracking-[0.18em] text-gold">Languages</p>
          <p className="mt-1 text-sm text-white/80">
            {LANGUAGES.map((l) => `${l.name} (${l.native})`).join(' · ')}
          </p>
        </div>

        {/* Explore — anchors to the sections on this page */}
        <div>
          <p className="text-xs font-black uppercase tracking-[0.18em] text-gold">Explore</p>
          <ul className="mt-4 space-y-2 text-sm font-semibold">
            <li><Link href="#about" className="hover:text-gold">About</Link></li>
            <li><Link href="#contact" className="hover:text-gold">Contact</Link></li>
          </ul>
          <p className="mt-6 text-xs font-bold uppercase tracking-[0.18em] text-gold">Office hours</p>
          <p className="mt-2 text-sm text-white/80">{CONTACT.hours}</p>
        </div>

        {/* Credentials — about Jawad */}
        <div>
          <p className="text-xs font-black uppercase tracking-[0.18em] text-gold">Qualifications</p>
          <ul className="mt-4 space-y-3 text-sm leading-relaxed text-white/80">
            <li>IAA-registered immigration adviser — Level 1 Immigration and Level 1 Asylum and Protection (reg. {JAWAD.iaaRegistration})</li>
            <li>{JAWAD.postnominals} — {JAWAD.ifa}</li>
            <li>{JAWAD.qualification}</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <p className="text-xs font-black uppercase tracking-[0.18em] text-gold">Contact</p>
          <address className="mt-4 space-y-2 text-sm not-italic leading-relaxed text-white/80">
            <p>{CONTACT.addressLines[0]}<br />{CONTACT.addressLines[1]}</p>
            <p><a href={CONTACT.phoneHref} className="font-bold text-white hover:text-gold">{CONTACT.phoneDisplay}</a></p>
            <p><a href={CONTACT.whatsappHref} target="_blank" rel="noopener noreferrer" className="font-bold text-white hover:text-gold">WhatsApp {CONTACT.whatsappDisplay}</a></p>
            <p><a href={CONTACT.emailHref} className="font-bold text-white hover:text-gold">{CONTACT.emailDisplay}</a></p>
            <p>{CONTACT.hours}</p>
          </address>
        </div>
      </div>

      <div className="border-t border-white/15">
        <div className="mx-auto flex max-w-7xl flex-wrap items-start justify-between gap-3 px-4 py-5 text-xs leading-relaxed text-white/60 sm:px-6">
          <p>© {new Date().getFullYear()} {JAWAD.name}. All rights reserved.</p>
          <p className="max-w-2xl">
            {JAWAD.name} is an IAA-registered immigration adviser (Level 1 Immigration and Level 1 Asylum
            and Protection, registration {JAWAD.iaaRegistration}). Nothing on this website is legal advice.
          </p>
        </div>
      </div>
    </footer>
  );
}
