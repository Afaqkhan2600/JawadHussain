import type { Metadata } from 'next';
import { SITE_URL, CONTACT, JAWAD, FIRMS } from './site';

export function siteMetadata(opts: {
  title: string;
  description: string;
  path?: string;
  keywords?: string[];
}): Metadata {
  const url = `${SITE_URL}${opts.path ?? '/'}`;
  return {
    title: opts.title,
    description: opts.description,
    keywords: opts.keywords,
    alternates: { canonical: url },
    openGraph: {
      title: opts.title,
      description: opts.description,
      url,
      siteName: 'Jawad Hussain — jawadhussain.co.uk',
      type: 'website',
      locale: 'en_GB',
    },
    twitter: {
      card: 'summary_large_image',
      title: opts.title,
      description: opts.description,
    },
    robots: { index: true, follow: true },
  };
}

/** Person schema for Jawad Hussain. */
export function personJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: JAWAD.name,
    jobTitle: JAWAD.role,
    url: SITE_URL,
    address: {
      '@type': 'PostalAddress',
      streetAddress: '17 Roding House, 2 Cambridge Road',
      addressLocality: 'Barking, London',
      postalCode: 'IG11 8NL',
      addressCountry: 'GB',
    },
    telephone: CONTACT.phoneDisplay,
    email: CONTACT.email,
    knowsLanguage: ['English', 'Hindi', 'Urdu', 'Pashto', 'Dari', 'Farsi', 'Punjabi'],
    worksFor: [
      { '@type': 'Organization', name: FIRMS.accountancy.company, url: FIRMS.accountancy.url },
      { '@type': 'Organization', name: FIRMS.law.company, url: FIRMS.law.url },
    ],
  };
}

/** Organisation schema for the two practices at the one Barking office. */
export function organisationJsonLd() {
  const address = {
    '@type': 'PostalAddress',
    streetAddress: '17 Roding House, 2 Cambridge Road',
    addressLocality: 'Barking, London',
    postalCode: 'IG11 8NL',
    addressCountry: 'GB',
  };
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: 'Jawad Hussain — Immigration & Accountancy, Barking',
    url: SITE_URL,
    telephone: CONTACT.phoneDisplay,
    email: CONTACT.email,
    address,
    openingHours: 'Mo-Fr 12:00-22:00',
    department: [
      {
        '@type': 'AccountingService',
        name: FIRMS.accountancy.name,
        url: FIRMS.accountancy.url,
        address: { ...address, streetAddress: 'Office Suite 17A, 17 Roding House, 2 Cambridge Road' },
      },
      {
        '@type': 'LegalService',
        name: FIRMS.law.name,
        url: FIRMS.law.url,
        address: { ...address, streetAddress: 'Office Suite 17B, 17 Roding House, 2 Cambridge Road' },
      },
    ],
  };
}

export function faqJsonLd(faqs: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}
