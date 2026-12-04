import type { Metadata } from 'next';
import { siteMetadata, organisationJsonLd } from '@/lib/seo';
import { CONTACT, FIRMS } from '@/lib/site';
import { BookingForm } from '@/components/BookingForm';

export const metadata: Metadata = siteMetadata({
  title: 'Contact — Jawad Hussain, Roding House, Barking IG11 8NL',
  description:
    'Contact Jawad Hussain in Barking, London: 17 Roding House, 2 Cambridge Road, Barking IG11 8NL. Phone 020 3930 0063, WhatsApp +44 7345 567095, Monday–Friday 12:00 PM – 10:00 PM.',
  path: '/contact',
});

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organisationJsonLd()) }}
      />
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <p className="text-xs font-black uppercase tracking-[0.2em] text-wine">Contact</p>
        <h1 className="mt-2 max-w-3xl text-4xl sm:text-6xl">Visit us in Barking.</h1>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-ink/75">
          Both firms are in the same building — 17 Roding House, 2 Cambridge Road, Barking, London IG11 8NL.
          Suite 17A is Adam Financial Accountants. Suite 17B is Adam Law Chambers.
        </p>

        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          <div className="border-2 border-ink p-6">
            <p className="text-xs font-black uppercase tracking-[0.2em] text-wine">Call or message</p>
            <p className="mt-3 text-xl font-black"><a href={CONTACT.phoneHref} className="underline underline-offset-4">{CONTACT.phoneDisplay}</a></p>
            <p className="mt-2 text-sm leading-relaxed">WhatsApp: <a href={CONTACT.whatsappHref} target="_blank" rel="noopener noreferrer" className="font-black underline underline-offset-4">{CONTACT.whatsappDisplay}</a></p>
            <p className="mt-2 text-sm text-ink/70">{CONTACT.hours}</p>
          </div>
          <div className="border-2 border-ink p-6">
            <p className="text-xs font-black uppercase tracking-[0.2em] text-wine">Email</p>
            <p className="mt-3 text-sm leading-relaxed">
              Accountancy: <a href={`mailto:${CONTACT.email}`} className="font-black underline underline-offset-4 break-all">{CONTACT.email}</a>
            </p>
            <p className="mt-2 text-sm leading-relaxed">
              Law: <a href={`mailto:${CONTACT.lawEmail}`} className="font-black underline underline-offset-4 break-all">{CONTACT.lawEmail}</a>
            </p>
            <p className="mt-2 text-sm leading-relaxed text-ink/70">
              Phone {CONTACT.phoneDisplay} is the same for both firms.
            </p>
          </div>
          <div className="border-2 border-ink bg-navy p-6 text-white">
            <p className="text-xs font-black uppercase tracking-[0.2em] text-gold">Office</p>
            <p className="mt-3 text-xl font-black leading-snug">{CONTACT.addressLines[0]}<br />{CONTACT.addressLines[1]}</p>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CONTACT.addressShort)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block bg-white px-5 py-3 text-sm font-black uppercase tracking-wide text-ink hover:bg-gold"
            >
              Get directions →
            </a>
          </div>
        </div>
      </section>
      <BookingForm />
    </>
  );
}
