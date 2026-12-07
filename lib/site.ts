// Site-wide constants. Plain (non-client) module — do not add 'use client' here.
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://jawadhussain.co.uk';
export const SITE_NAME = 'Jawad Hussain';

export const CONTACT = {
  phoneDisplay: '020 3930 0063',
  phoneHref: 'tel:+442039300063',
  whatsappDisplay: '+44 7345 567095',
  whatsappHref: 'https://wa.me/447345567095',
  emailDisplay: 'Contact@jawadhussain.co.uk',
  emailHref: 'mailto:Contact@jawadhussain.co.uk',
  // Office hours as corrected by Afaq, 2026-12-04: 12pm – 10pm.
  hours: 'Monday – Friday, 12:00 PM – 10:00 PM',
  hoursShort: 'Monday – Friday, 12pm – 10pm',
  // Address must always be written in full — never just "Roding House".
  addressLines: ['17 Roding House, 2 Cambridge Road', 'Barking, London IG11 8NL'],
  addressShort: '17 Roding House, 2 Cambridge Road, Barking IG11 8NL',
} as const;

export const JAWAD = {
  name: 'Jawad Hussain',
  postnominals: 'AFA MIPA',
  // Headline titles as Afaq worded them, 2026-12-07.
  role: 'Immigration Lawyer, Commissioner for Oaths and Accountant',
  qualification: 'LLM Immigration Law (University of Sunderland)',
  ifa: 'Associate member of the Institute of Financial Accountants (IFA)',
  iaa: 'IAA-registered immigration adviser — Level 1 Immigration and Level 1 Asylum and Protection',
  iaaRegistration: '003Nz00000SE4RpIAL',
} as const;

// The two firms — one line each on this site only. Their details live on
// their own websites. No company numbers or office suites on this page.
export const FIRMS = {
  accountancy: {
    name: 'Adam Financial Accountants',
    url: 'https://adamfinancialaccountants.co.uk',
    comingSoon: false,
  },
  law: {
    name: 'Adam Law Chambers',
    url: 'https://adamlawchambers.co.uk',
    // Law-firm site is not ready yet — the domain is linked and marked "coming soon".
    comingSoon: true,
  },
} as const;

export const LANGUAGES: { name: string; native: string }[] = [
  { name: 'English', native: 'English' },
  { name: 'Hindi', native: 'हिन्दी' },
  { name: 'Urdu', native: 'اردو' },
  { name: 'Pashto', native: 'پښتو' },
  { name: 'Dari', native: 'دری' },
  { name: 'Farsi', native: 'فارسی' },
  { name: 'Punjabi', native: 'ਪੰਜਾਬੀ' },
];
