// Site-wide constants. Plain (non-client) module — do not add 'use client' here.
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://jawadhussain.co.uk';
export const SITE_NAME = 'Jawad Hussain';

export const CONTACT = {
  phoneDisplay: '020 3930 0063',
  phoneHref: 'tel:+442039300063',
  email: 'info@adamfinancialaccountants.co.uk',
  lawEmail: 'info@adamlawchambers.co.uk',
  whatsappDisplay: '+44 7345 567095',
  whatsappHref: 'https://wa.me/447345567095',
  // Office hours as corrected by Afaq, 2026-12-04: 12pm – 10pm.
  hours: 'Monday – Friday, 12:00 PM – 10:00 PM',
  // Address must always be written in full — never just "Roding House".
  addressLines: ['17 Roding House, 2 Cambridge Road', 'Barking, London IG11 8NL'],
  addressShort: '17 Roding House, 2 Cambridge Road, Barking IG11 8NL',
} as const;

export const JAWAD = {
  name: 'Jawad Hussain',
  postnominals: 'AFA MIPA',
  role: 'Immigration Adviser & Financial Accountant',
  qualification: 'LLM Immigration Law (University of Sunderland)',
  ifa: 'Associate member of the Institute of Financial Accountants (IFA)',
  iaa: 'IAA-registered immigration adviser — Level 1 Immigration and Level 1 Asylum and Protection',
  iaaRegistration: '003Nz00000SE4RpIAL',
} as const;

export const FIRMS = {
  accountancy: {
    suite: '17A',
    name: 'Adam Financial Accountants',
    company: 'Adam Financial Accountants Ltd',
    companyNo: '15493165',
    url: 'https://adamfinancialaccountants.co.uk',
    email: 'info@adamfinancialaccountants.co.uk',
    comingSoon: false,
  },
  law: {
    suite: '17B',
    name: 'Adam Law Chambers',
    company: 'Adam Law Chambers Ltd',
    companyNo: '17001924',
    url: 'https://adamlawchambers.co.uk',
    email: 'info@adamlawchambers.co.uk',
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
