import type { Metadata } from 'next';
import Link from 'next/link';
import { siteMetadata, faqJsonLd } from '@/lib/seo';
import { CONTACT, FIRMS, JAWAD } from '@/lib/site';
import { IMMIGRATION_SERVICES, IMMIGRATION_FAQS } from '@/data/content';
import { Checklists } from '@/components/Checklists';
import { Faq } from '@/components/Faq';

export const metadata: Metadata = siteMetadata({
  title: 'Immigration — Adam Law Chambers, Barking, London | Jawad Hussain',
  description:
    'Immigration advice from Jawad Hussain, IAA-registered adviser (Level 1 Immigration and Level 1 Asylum and Protection) at Adam Law Chambers, Suite 17B, 17 Roding House, 2 Cambridge Road, Barking IG11 8NL. Spouse, Skilled Worker and student visas, ILR and British citizenship.',
  path: '/immigration',
  keywords: [
    'immigration adviser Barking',
    'spouse visa UK',
    'Skilled Worker visa',
    'ILR',
    'British citizenship',
    'Adam Law Chambers',
  ],
});

export default function ImmigrationPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(IMMIGRATION_FAQS)) }}
      />
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <p className="text-xs font-black uppercase tracking-[0.2em] text-wine">Suite 17B — {FIRMS.law.name}</p>
        <h1 className="mt-2 max-w-3xl text-4xl sm:text-6xl">Immigration advice you can trust.</h1>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-ink/75">
          {JAWAD.name} is an IAA-registered immigration adviser — Level 1 Immigration and Level 1
          Asylum and Protection, registration {JAWAD.iaaRegistration}. He advises on personal and
          business immigration, from first application to British citizenship.
        </p>
        <p className="mt-3 max-w-3xl leading-relaxed text-ink/75">
          He is an immigration adviser, <strong>not a solicitor</strong>, and he is clear about that
          with every client.
        </p>

        <h2 className="mt-12 text-3xl sm:text-4xl">Immigration services</h2>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2">
          {IMMIGRATION_SERVICES.map((s) => (
            <li key={s.title} className="border-2 border-ink p-5">
              <p className="font-black">{s.title}</p>
              <p className="mt-1 text-sm leading-relaxed text-ink/70">{s.detail}</p>
            </li>
          ))}
        </ul>

        <div className="mt-12 border-2 border-ink bg-wine-soft p-6 sm:p-8">
          <h2 className="text-2xl sm:text-3xl">What does IAA Level 1 mean?</h2>
          <p className="mt-3 max-w-3xl leading-relaxed text-ink/75">
            The Immigration Advice Authority (IAA) regulates immigration advisers in the UK. Level 1
            covers advice and applications for immigration and asylum — the work {FIRMS.law.name}{' '}
            does. Level 1 advisers can advise on and prepare applications, and can represent clients
            before the Home Office. Your adviser&rsquo;s registration can be checked with the IAA.
          </p>
          <p className="mt-3 max-w-3xl leading-relaxed text-ink/75">
            Fees depend on the work involved, so they are confirmed in writing after your first
            consultation, before anything is filed. You will know the full fixed fee in advance.
          </p>
        </div>
      </section>

      <Checklists firm="law" />

      <Faq faqs={IMMIGRATION_FAQS} />

      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6">
        <div className="border-2 border-ink bg-navy p-6 text-white sm:p-8">
          <h2 className="text-2xl sm:text-3xl">Start with a consultation</h2>
          <p className="mt-3 max-w-2xl leading-relaxed text-white/85">
            Call {CONTACT.phoneDisplay}, WhatsApp {CONTACT.whatsappDisplay}, or email{' '}
            {CONTACT.lawEmail}. The office is at {CONTACT.addressShort}, {CONTACT.hours}.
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
