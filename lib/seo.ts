import type { Metadata } from 'next';
import { SITE_URL, CONTACT, JAWAD } from './site';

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
    email: CONTACT.emailDisplay,
    knowsLanguage: ['English', 'Hindi', 'Urdu', 'Pashto', 'Dari', 'Farsi', 'Punjabi'],
  };
}
