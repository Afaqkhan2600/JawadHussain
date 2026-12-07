import type { Metadata } from 'next';
import { siteMetadata, personJsonLd } from '@/lib/seo';
import { CONTACT, FIRMS, JAWAD, LANGUAGES } from '@/lib/site';

export const metadata: Metadata = siteMetadata({
  title: 'Jawad Hussain — Immigration Lawyer, Commissioner for Oaths & Accountant, Barking, London',
  description:
    'Jawad Hussain — Immigration Lawyer, Commissioner for Oaths and Accountant in Barking, London. IAA-registered immigration adviser (Level 1 Immigration and Level 1 Asylum and Protection, registration 003Nz00000SE4RpIAL), AFA MIPA. 17 Roding House, 2 Cambridge Road, Barking IG11 8NL. Call 020 3930 0063. English, Hindi, Urdu, Pashto, Dari, Farsi and Punjabi.',
  path: '/',
  keywords: [
    'Jawad Hussain',
    'immigration lawyer Barking',
    'immigration lawyer London',
    'Commissioner for Oaths Barking',
    'accountant Barking',
  ],
});

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([personJsonLd()]),
        }}
      />

      {/* ============ HERO 3 — Burgundy Banner ============ */}
      <section className="bg-wine text-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
          <div className="grid items-center gap-9 lg:grid-cols-[1fr_260px]">
            <div>
              <h1 className="font-serif text-4xl leading-tight sm:text-5xl">{JAWAD.name}</h1>
              <p className="mt-3 text-base font-bold leading-snug text-[#e8c87a] sm:text-lg">
                Immigration Lawyer, Commissioner for Oaths and Accountant
              </p>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
                One person you deal with from start to finish, in your own language, with
                honest advice and the fee confirmed in writing before any work starts.
              </p>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/65">
                {JAWAD.iaa}. Registration {JAWAD.iaaRegistration}.
              </p>
            </div>
            {/* Plain photo — just an image tag, nothing clever. The file
                is public/images/jawad-hussain.png (included in the zip). */}
            <img
              src="/images/jawad-hussain.png"
              alt="Jawad Hussain"
              className="h-[300px] w-full max-w-[260px] border-[6px] border-white object-cover object-top shadow-[0_12px_30px_rgba(0,0,0,0.3)] lg:justify-self-end"
            />
          </div>
          {/* Facts strip — a deeper burgundy bar, with padding all round so
              the first item is not pushed to the very left edge. */}
          <div className="mt-10 flex flex-wrap gap-x-7 gap-y-2 rounded-lg bg-wine-deep px-5 py-4 text-[13px] font-bold tracking-[0.06em] text-[#e8c87a]">
            <span>7 LANGUAGES</span>
            <span>IAA REGISTERED</span>
            <span>AFA MIPA</span>
            <span>LLM IMMIGRATION LAW</span>
            <span>BARKING, LONDON</span>
          </div>
        </div>
      </section>

      {/* ============ FREE FIRST CONSULTATION — gold band ============ */}
      <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
        <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 rounded-lg bg-gold px-6 py-4 text-center shadow-[0_10px_28px_rgba(15,36,64,0.12)]">
          <p className="text-base font-black text-ink sm:text-lg">
            ✓ Your first consultation is free
          </p>
          <p className="text-base text-ink/75 sm:text-lg">— no obligation.</p>
          <a
            href={CONTACT.phoneHref}
            className="text-base font-black text-ink underline underline-offset-4 hover:text-wine sm:text-lg"
          >
            Call {CONTACT.phoneDisplay}
          </a>
        </div>
      </section>

      {/* ============ SPLIT — the two firms, one person ============ */}
      {/* Same side margins as the rest of the page content. */}
      <section className="mx-auto grid max-w-7xl px-4 sm:px-6 md:grid-cols-2">
        <div className="bg-wine px-6 py-12 text-white sm:px-10">
          <h2 className="font-serif text-3xl sm:text-4xl">Immigration</h2>
          <p className="mt-4 max-w-md text-base leading-relaxed text-white/85">
            Immigration work through Adam Law Chambers — visas, settlement and protection, in
            your own language.
          </p>
          <a
            href={FIRMS.law.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-block bg-white px-7 py-4 text-sm font-black uppercase tracking-wide text-ink shadow-[4px_4px_0_rgba(0,0,0,0.35)] hover:bg-gold"
          >
            Immigration Services →
          </a>
        </div>
        <div className="bg-navy px-6 py-12 text-white sm:px-10">
          <h2 className="font-serif text-3xl sm:text-4xl">Accountancy</h2>
          <p className="mt-4 max-w-md text-base leading-relaxed text-white/85">
            Accountancy through Adam Financial Accountants — accounts, tax and bookkeeping,
            explained plainly.
          </p>
          <a
            href={FIRMS.accountancy.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-block bg-white px-7 py-4 text-sm font-black uppercase tracking-wide text-ink shadow-[4px_4px_0_rgba(0,0,0,0.35)] hover:bg-gold"
          >
            Accountancy Services →
          </a>
        </div>
      </section>

      {/* ============ ABOUT ============ */}
      <section id="about">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
          <h2 className="font-serif text-3xl sm:text-4xl">About Jawad</h2>
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-ink/75 sm:text-lg">
            IAA-registered immigration adviser, Level 1 Immigration and Level 1 Asylum and
            Protection. AFA MIPA, Associate member of the Institute of Financial Accountants.
            LLM Immigration Law, University of Sunderland.
          </p>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-ink/75">
            Jawad Hussain is an immigration lawyer, Commissioner for Oaths and accountant based
            in Barking, East London. He works in your language, explains everything plainly,
            and tells you honestly when an application is not the right step.
          </p>
        </div>
      </section>

      {/* ============ QUALIFICATIONS — table (warm cream middle section) ============ */}
      <section id="qualifications" className="bg-smoke text-ink">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
          <h2 className="font-serif text-3xl sm:text-4xl">Qualifications &amp; About Jawad</h2>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-ink/75">
            Jawad Hussain is an immigration lawyer, Commissioner for Oaths and accountant
            based in Barking, East London. He deals with every client himself, in your own
            language, and explains everything plainly before any work starts.
          </p>
          <table className="mt-8 w-full max-w-4xl border-collapse border-2 border-ink bg-white text-left text-ink">
            <tbody>
              <tr className="border-b border-line">
                <th scope="row" className="w-40 px-5 py-4 align-top text-xs font-black uppercase tracking-[0.14em] text-wine sm:w-56">Immigration</th>
                <td className="px-5 py-4 text-base leading-relaxed">
                  IAA-registered immigration adviser — Level 1 Immigration and Level 1 Asylum
                  and Protection. Registration 003Nz00000SE4RpIAL.
                </td>
              </tr>
              <tr className="border-b border-line">
                <th scope="row" className="w-40 px-5 py-4 align-top text-xs font-black uppercase tracking-[0.14em] text-wine sm:w-56">Accountancy</th>
                <td className="px-5 py-4 text-base leading-relaxed">
                  AFA MIPA — Associate member of the Institute of Financial Accountants (IFA).
                </td>
              </tr>
              <tr className="border-b border-line">
                <th scope="row" className="w-40 px-5 py-4 align-top text-xs font-black uppercase tracking-[0.14em] text-wine sm:w-56">Education</th>
                <td className="px-5 py-4 text-base leading-relaxed">
                  LLM Immigration Law — University of Sunderland.
                </td>
              </tr>
              <tr>
                <th scope="row" className="w-40 px-5 py-4 align-top text-xs font-black uppercase tracking-[0.14em] text-wine sm:w-56">Languages</th>
                <td className="px-5 py-4 text-base leading-relaxed">
                  English, Hindi, Urdu, Pashto, Dari, Farsi and Punjabi.
                </td>
              </tr>
            </tbody>
          </table>

          {/* Jawad can help you in different languages */}
          <h3 className="mt-12 font-serif text-2xl sm:text-3xl">Jawad Can Help You in Different Languages</h3>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-ink/75">
            Talk to Jawad in the language you are most comfortable with — no translator
            needed, nothing lost in translation.
          </p>
          <div className="mt-6 flex max-w-4xl flex-wrap gap-3">
            {LANGUAGES.map((l) => (
              <span
                key={l.name}
                className="rounded-full border border-gold-dark px-4 py-2 text-sm font-bold text-wine"
              >
                {l.name} <span className="font-normal text-ink/60">({l.native})</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ============ CONTACT STRIP ============ */}
      <section id="contact" className="border-t-2 border-ink">
        <div className="mx-auto grid max-w-7xl gap-0 md:grid-cols-3">
          <div className="px-4 py-7 sm:px-6">
            <p className="text-xs font-black uppercase tracking-[0.18em] text-wine">Call</p>
            <p className="mt-3 text-base leading-relaxed">
              <a href={CONTACT.phoneHref} className="font-bold underline underline-offset-4">{CONTACT.phoneDisplay}</a>
            </p>
            <p className="mt-1 text-base leading-relaxed">
              WhatsApp:{' '}
              <a href={CONTACT.whatsappHref} target="_blank" rel="noopener noreferrer" className="font-bold underline underline-offset-4">
                {CONTACT.whatsappDisplay}
              </a>
            </p>
            <p className="mt-1 text-base leading-relaxed">
              Email:{' '}
              <a href={CONTACT.emailHref} className="font-bold underline underline-offset-4">
                {CONTACT.emailDisplay}
              </a>
            </p>
          </div>
          <div className="border-t border-line px-4 py-7 sm:px-6 md:border-l md:border-t-0">
            <p className="text-xs font-black uppercase tracking-[0.18em] text-wine">Offices</p>
            <p className="mt-3 text-base font-bold leading-snug">Adam Law Chambers</p>
            <p className="mt-1 text-sm leading-relaxed text-ink/75">
              Suite 17B, 17 Roding House, 2 Cambridge Road, Barking IG11 8NL
            </p>
            <p className="mt-4 text-base font-bold leading-snug">Adam Financial Accountants</p>
            <p className="mt-1 text-sm leading-relaxed text-ink/75">
              Suite 17A, 17 Roding House, 2 Cambridge Road, Barking IG11 8NL
            </p>
          </div>
          <div className="border-t border-line px-4 py-7 sm:px-6 md:border-l md:border-t-0">
            <p className="text-xs font-black uppercase tracking-[0.18em] text-wine">Hours</p>
            <p className="mt-3 text-base leading-relaxed">{CONTACT.hoursShort}</p>
          </div>
        </div>
      </section>
    </>
  );
}
