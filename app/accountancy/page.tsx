import type { Metadata } from 'next';
import Link from 'next/link';
import { siteMetadata } from '@/lib/seo';
import { CONTACT, FIRMS, JAWAD } from '@/lib/site';
import { ACCOUNTANCY_SERVICES, TAX_DATES } from '@/data/content';
import { Checklists } from '@/components/Checklists';

export const metadata: Metadata = siteMetadata({
  title: 'Accountancy — Adam Financial Accountants, Barking, London | Jawad Hussain',
  description:
    'Accountancy and tax support from Jawad Hussain AFA MIPA at Adam Financial Accountants, Suite 17A, 17 Roding House, 2 Cambridge Road, Barking IG11 8NL. Company accounts, Self Assessment, VAT, payroll and bookkeeping.',
  path: '/accountancy',
  keywords: [
    'accountant Barking',
    'accountants London',
    'Self Assessment tax return',
    'limited company accounts',
    'Adam Financial Accountants',
  ],
});

export default function AccountancyPage() {
  return (
    <>
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <p className="text-xs font-black uppercase tracking-[0.2em] text-wine">Suite 17A — {FIRMS.accountancy.name}</p>
        <h1 className="mt-2 max-w-3xl text-4xl sm:text-6xl">Accounts, tax &amp; bookkeeping — done properly.</h1>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-ink/75">
          {JAWAD.name} {JAWAD.postnominals} is Lead Accountant and Director of{' '}
          {FIRMS.accountancy.name}. He prepares and reviews clients&rsquo; accounts, oversees tax work
          and assists with HMRC and Companies House matters.
        </p>

        <h2 className="mt-12 text-3xl sm:text-4xl">Accountancy services</h2>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2">
          {ACCOUNTANCY_SERVICES.map((s) => (
            <li key={s.title} className="border-2 border-ink p-5">
              <p className="font-black">{s.title}</p>
              <p className="mt-1 text-sm leading-relaxed text-ink/70">{s.detail}</p>
            </li>
          ))}
        </ul>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <div className="border-2 border-ink p-6 sm:p-8">
            <h2 className="text-2xl sm:text-3xl">Who it helps</h2>
            <ul className="mt-4 space-y-2 text-sm leading-relaxed sm:text-base">
              <li><strong>Limited companies</strong> — annual accounts, Corporation Tax and filings.</li>
              <li><strong>Sole traders</strong> — bookkeeping and Self Assessment, kept simple.</li>
              <li><strong>Landlords</strong> — rental income, expenses and tax returns.</li>
              <li><strong>Directors</strong> — personal tax returns, dividends and planning.</li>
              <li><strong>Individuals</strong> — tax returns and HMRC letters, explained plainly.</li>
            </ul>
          </div>
          <div className="border-2 border-ink bg-smoke p-6 sm:p-8">
            <h2 className="text-2xl sm:text-3xl">Key tax dates</h2>
            <dl className="mt-4 space-y-3 text-sm leading-relaxed sm:text-base">
              {TAX_DATES.map((t) => (
                <div key={t.date} className="border-b border-line pb-3">
                  <dt className="font-black">{t.date}</dt>
                  <dd className="text-ink/70">{t.what}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-xs leading-relaxed text-ink/60">
              Deadlines depend on your own dates — Jawad will confirm yours at your consultation.
            </p>
          </div>
        </div>
      </section>

      <Checklists firm="accountancy" />

      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6">
        <div className="border-2 border-ink bg-navy p-6 text-white sm:p-8">
          <h2 className="text-2xl sm:text-3xl">Make your accounts simpler</h2>
          <p className="mt-3 max-w-2xl leading-relaxed text-white/85">
            Call {CONTACT.phoneDisplay}, WhatsApp {CONTACT.whatsappDisplay}, or email{' '}
            {CONTACT.email}. The office is at {CONTACT.addressShort}, {CONTACT.hours}.
          </p>
          <Link
            href="/contact"
            className="mt-5 inline-block bg-white px-5 py-3 text-sm font-black uppercase tracking-wide text-ink hover:bg-gold"
          >
            Contact us →
          </Link>
        </div>
      </section>
    </>
  );
}
