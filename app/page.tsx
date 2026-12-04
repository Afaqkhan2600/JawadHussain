import type { Metadata } from 'next';
import Link from 'next/link';
import { siteMetadata, personJsonLd, organisationJsonLd } from '@/lib/seo';
import { CONTACT, FIRMS, JAWAD, LANGUAGES } from '@/lib/site';
import { Portrait } from '@/components/Portrait';

export const metadata: Metadata = siteMetadata({
  title: 'Jawad Hussain — Immigration Adviser & Financial Accountant, Barking, London',
  description:
    'Jawad Hussain AFA MIPA — IAA-registered immigration adviser (Level 1 Immigration & Asylum) and financial accountant in Barking, London. Adam Financial Accountants (Suite 17A) and Adam Law Chambers (Suite 17B), 17 Roding House, 2 Cambridge Road, Barking IG11 8NL. English, Hindi, Urdu, Pashto, Dari, Farsi and Punjabi.',
  path: '/',
  keywords: [
    'Jawad Hussain',
    'immigration adviser Barking',
    'immigration adviser London',
    'accountant Barking',
    'Adam Financial Accountants',
    'Adam Law Chambers',
    'spouse visa UK',
    'Skilled Worker visa',
  ],
});

const DETAILS: { label: string; value: string }[] = [
  { label: 'Name', value: `${JAWAD.name} ${JAWAD.postnominals}` },
  { label: 'What he does', value: JAWAD.role },
  { label: 'Qualifications', value: `${JAWAD.qualification} · ${JAWAD.ifa}` },
  { label: 'Immigration regulation', value: `${JAWAD.iaa} — registration ${JAWAD.iaaRegistration}` },
  { label: 'Office', value: CONTACT.addressShort },
  { label: 'Suite 17A', value: `${FIRMS.accountancy.name} — ${FIRMS.accountancy.company} (No. ${FIRMS.accountancy.companyNo})` },
  { label: 'Suite 17B', value: `${FIRMS.law.name} — ${FIRMS.law.company} (No. ${FIRMS.law.companyNo})` },
  { label: 'Phone', value: `${CONTACT.phoneDisplay} (same for both firms)` },
  { label: 'Email — accountancy', value: CONTACT.email },
  { label: 'Email — law', value: CONTACT.lawEmail },
  { label: 'WhatsApp', value: CONTACT.whatsappDisplay },
  { label: 'Hours', value: CONTACT.hours },
  { label: 'Languages', value: LANGUAGES.map((l) => `${l.name} (${l.native})`).join(' · ') },
];

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([personJsonLd(), organisationJsonLd()]) }}
      />

      {/* ============ HEADER: JAWAD ============ */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20">
        <div className="grid items-start gap-10 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Portrait className="w-full max-w-sm" />
          </div>
          <div className="lg:col-span-3">
            <p className="text-xs font-black uppercase tracking-[0.2em] text-wine">
              Immigration Adviser &amp; Financial Accountant — Barking, London
            </p>
            <h1 className="mt-3 font-serif text-4xl leading-tight sm:text-6xl">
              {JAWAD.name} <span className="text-gold-dark">{JAWAD.postnominals}</span>
            </h1>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink/75">
              {JAWAD.role} based in Barking, East London. He leads two practices from one office —
              {FIRMS.accountancy.name} in Suite 17A and {FIRMS.law.name} in Suite 17B.
            </p>
            <p className="mt-3 max-w-2xl leading-relaxed text-ink/75">
              One person you deal with from start to finish, in your own language, with honest advice
              and the fee confirmed in writing before any work starts.
            </p>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ink/70">
              {JAWAD.iaa}. Registration {JAWAD.iaaRegistration}. Jawad is an immigration adviser,{' '}
              <strong>not a solicitor</strong>.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/immigration"
                className="bg-wine px-7 py-4 text-base font-black uppercase tracking-wide text-white shadow-[4px_4px_0_#1a1a1a] hover:bg-wine-deep"
              >
                Immigration Services
              </Link>
              <Link
                href="/accountancy"
                className="bg-navy px-7 py-4 text-base font-black uppercase tracking-wide text-white shadow-[4px_4px_0_#1a1a1a] hover:bg-navy-deep"
              >
                Accountancy Services
              </Link>
            </div>
            <p className="mt-3 text-sm text-ink/60">
              Immigration — Suite 17B · Accountancy — Suite 17A. Pick one to see its services.
            </p>
          </div>
        </div>
      </section>

      {/* ============ HIS DETAILS AT A GLANCE ============ */}
      <section className="border-y-2 border-ink bg-smoke">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
          <p className="text-xs font-black uppercase tracking-[0.2em] text-wine">His details at a glance</p>
          <h2 className="mt-2 text-3xl sm:text-4xl">All of Jawad&rsquo;s details</h2>
          <dl className="mt-8 grid gap-x-10 gap-y-5 sm:grid-cols-2">
            {DETAILS.map((d) => (
              <div key={d.label} className="border-b border-line pb-4">
                <dt className="text-xs font-black uppercase tracking-[0.15em] text-ink/60">{d.label}</dt>
                <dd className="mt-1 leading-relaxed">{d.value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 text-sm leading-relaxed text-ink/60">
            Jawad is adding more of his own details here — his story, in his own words.
          </p>
        </div>
      </section>

      {/* ============ THE TWO FIRMS ============ */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <p className="text-xs font-black uppercase tracking-[0.2em] text-wine">Two firms, one office</p>
        <h2 className="mt-2 text-3xl sm:text-4xl">Choose the firm you need</h2>
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <article className="border-2 border-ink">
            <div className="bg-navy px-6 py-5 text-white">
              <p className="text-xs font-black uppercase tracking-[0.2em] text-gold">Suite 17A</p>
              <h3 className="mt-1 text-2xl">{FIRMS.accountancy.name}</h3>
            </div>
            <div className="p-6">
              <p className="leading-relaxed text-ink/75">
                Accounts, tax and bookkeeping for companies, sole traders, landlords and individuals —
                done properly, explained plainly.
              </p>
              <p className="mt-3 text-sm font-bold text-ink/60">
                {FIRMS.accountancy.company} · No. {FIRMS.accountancy.companyNo}
              </p>
              <p className="mt-1 text-sm text-ink/60">Email: {CONTACT.email}</p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link href="/accountancy" className="bg-navy px-4 py-2.5 text-sm font-black uppercase tracking-wide text-white hover:bg-navy-deep">
                  Accountancy services
                </Link>
                <a
                  href={FIRMS.accountancy.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border-2 border-ink px-4 py-2.5 text-sm font-black uppercase tracking-wide hover:bg-smoke"
                >
                  Visit website →
                </a>
              </div>
            </div>
          </article>

          <article className="border-2 border-ink">
            <div className="bg-wine px-6 py-5 text-white">
              <p className="text-xs font-black uppercase tracking-[0.2em] text-gold">Suite 17B</p>
              <h3 className="mt-1 text-2xl">{FIRMS.law.name}</h3>
            </div>
            <div className="p-6">
              <p className="leading-relaxed text-ink/75">
                Personal and business immigration — from first application to British citizenship,
                including asylum and protection.
              </p>
              <p className="mt-3 text-sm font-bold text-ink/60">
                {FIRMS.law.company} · No. {FIRMS.law.companyNo}
              </p>
              <p className="mt-1 text-sm text-ink/60">Email: {CONTACT.lawEmail}</p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link href="/immigration" className="bg-wine px-4 py-2.5 text-sm font-black uppercase tracking-wide text-white hover:bg-wine-deep">
                  Immigration services
                </Link>
                <a
                  href={FIRMS.law.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border-2 border-ink px-4 py-2.5 text-sm font-black uppercase tracking-wide hover:bg-smoke"
                >
                  Visit website →
                </a>
              </div>
              <p className="mt-3 text-xs text-ink/60">
                The law firm&rsquo;s website is coming soon — the link above is a temporary one for now.
              </p>
            </div>
          </article>
        </div>
      </section>

      {/* ============ LANGUAGES + CONTACT (small, bottom) ============ */}
      <section className="border-t-2 border-ink bg-navy text-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
          <div className="grid gap-8 lg:grid-cols-2">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.2em] text-gold">Languages spoken</p>
              <p className="mt-3 text-sm leading-relaxed text-white/85">
                {LANGUAGES.map((l) => `${l.name} (${l.native})`).join(' · ')}
              </p>
              <p className="mt-2 text-sm text-white/70">
                Tell us your preferred language when you book.
              </p>
            </div>
            <div>
              <p className="text-xs font-black uppercase tracking-[0.2em] text-gold">Talk to the office</p>
              <p className="mt-3 text-lg font-black">
                <a href={CONTACT.phoneHref} className="underline underline-offset-4 hover:text-gold">
                  {CONTACT.phoneDisplay}
                </a>
              </p>
              <p className="mt-2 text-sm text-white/85">
                {CONTACT.addressShort} · {CONTACT.hours}
              </p>
              <Link
                href="/contact"
                className="mt-4 inline-block bg-white px-5 py-3 text-sm font-black uppercase tracking-wide text-ink hover:bg-gold"
              >
                Contact &amp; booking →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
