import type { Metadata } from 'next';
import Link from 'next/link';
import { siteMetadata, personJsonLd } from '@/lib/seo';
import { CONTACT, FIRMS, JAWAD, LANGUAGES } from '@/lib/site';
import { Portrait } from '@/components/Portrait';

export const metadata: Metadata = siteMetadata({
  title: 'About Jawad Hussain — Immigration Adviser & Financial Accountant',
  description:
    'Jawad Hussain AFA MIPA — LLM Immigration Law, IAA-registered immigration adviser (Level 1 Immigration and Level 1 Asylum and Protection) and financial accountant in Barking, London.',
  path: '/about',
});

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd()) }}
      />
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <p className="text-xs font-black uppercase tracking-[0.2em] text-wine">About Jawad</p>
        <h1 className="mt-2 max-w-3xl font-serif text-4xl sm:text-6xl">
          {JAWAD.name} <span className="text-gold-dark">{JAWAD.postnominals}</span>
        </h1>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-ink/75">
          {JAWAD.role} in Barking, East London. Jawad leads two practices from one office at
          17 Roding House — {FIRMS.accountancy.name} in Suite 17A and {FIRMS.law.name} in Suite 17B.
        </p>

        <div className="mt-10 grid gap-8 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <Portrait className="w-full max-w-sm" />
          </div>
          <div className="space-y-6 lg:col-span-2">
            <div className="border-2 border-ink bg-navy p-6 text-white">
              <p className="text-xs font-black uppercase tracking-[0.2em] text-gold">Credentials</p>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed">
                <li><strong>LLM Immigration Law</strong> — University of Sunderland</li>
                <li><strong>AFA MIPA</strong> — Associate member of the Institute of Financial Accountants (IFA)</li>
                <li><strong>IAA-registered immigration adviser</strong> — Level 1 Immigration and Level 1 Asylum and Protection, registration {JAWAD.iaaRegistration}</li>
                <li><strong>Lead Accountant &amp; Director</strong> — {FIRMS.accountancy.company} (No. {FIRMS.accountancy.companyNo})</li>
                <li><strong>Director</strong> — {FIRMS.law.company} (No. {FIRMS.law.companyNo})</li>
              </ul>
            </div>
            <div className="border-2 border-ink p-6">
              <p className="text-xs font-black uppercase tracking-[0.2em] text-wine">Languages</p>
              <p className="mt-3 leading-relaxed">
                {LANGUAGES.map((l) => `${l.name} (${l.native})`).join(' · ')}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-ink/70">
                Tell us your preferred language when you book — appointments can be arranged in any of these.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 max-w-3xl space-y-4 leading-relaxed text-ink/75">
          <h2 className="text-2xl sm:text-3xl">How Jawad works</h2>
          <p>
            As Lead Accountant and Director of {FIRMS.accountancy.name}, Jawad is responsible for
            preparing and reviewing clients’ accounts, overseeing tax work and assisting with HMRC and
            Companies House matters. As an IAA-registered immigration adviser, he advises on personal
            and business immigration — from initial applications through to British citizenship.
          </p>
          <p>
            He is an immigration adviser, <strong>not a solicitor</strong>, and he is clear about that
            with every client. What he offers instead is direct, personal advice from the person who
            handles your case — in plain language, in your language, with the fee confirmed in writing
            before any work starts.
          </p>
          <p>
            <Link href="/immigration" className="font-black uppercase tracking-wide underline underline-offset-4">
              Immigration services →
            </Link>{' '}
            <Link href="/accountancy" className="ml-4 font-black uppercase tracking-wide underline underline-offset-4">
              Accountancy services →
            </Link>{' '}
            <Link href="/contact" className="ml-4 font-black uppercase tracking-wide underline underline-offset-4">
              Contact us →
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}
