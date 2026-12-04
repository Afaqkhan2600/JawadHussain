// ---------------------------------------------------------------------------
// Content for jawadhussain.co.uk — verified facts only. No fees or prices
// are stated anywhere: fees are confirmed in writing after a first
// consultation. Jawad is an IAA-registered immigration adviser, NOT a
// solicitor — that is stated explicitly in the FAQs.
// ---------------------------------------------------------------------------

export type FirmKey = 'accountancy' | 'law';

export const ACCOUNTANCY_SERVICES: { title: string; detail: string }[] = [
  { title: 'Limited company accounts', detail: 'Annual accounts, Corporation Tax (CT600) and statutory filings with Companies House and HMRC.' },
  { title: 'Self Assessment tax returns', detail: 'Personal tax returns for directors, sole traders, landlords and individuals — prepared, checked and filed on time.' },
  { title: 'Bookkeeping', detail: 'Organised, up-to-date records so you always know where your business stands.' },
  { title: 'VAT registration & returns', detail: 'VAT registration, returns and advice on the right scheme for your business.' },
  { title: 'Payroll & PAYE', detail: 'Payroll, PAYE and pension duties handled accurately and on schedule.' },
  { title: 'Company formation', detail: 'Setting up a limited company with Companies House, done properly from day one.' },
  { title: 'HMRC letters & compliance', detail: 'Clear help with HMRC letters, enquiries and compliance — no jargon, just the next step.' },
  { title: 'Business tax planning', detail: 'Practical planning so you keep more of what your business earns, within the rules.' },
  { title: 'Probate & Inheritance Tax', detail: 'Estate accounts, Inheritance Tax returns and financial reporting for executors.' },
];

export const IMMIGRATION_SERVICES: { title: string; detail: string }[] = [
  { title: 'Spouse & partner visas', detail: 'Applications to join or remain with your partner in the UK, with a full document check first.' },
  { title: 'Skilled Worker visas', detail: 'Work visas where you have a UK job offer, including sponsor and salary requirements explained plainly.' },
  { title: 'Student visas', detail: 'Applications to study in the UK, including CAS, funds and English language requirements.' },
  { title: 'Visit visas', detail: 'Visitor applications for family, business and tourism, prepared with the evidence the Home Office looks for.' },
  { title: 'Family visas', detail: 'Applications for parents, children and other family members, with honest advice on eligibility.' },
  { title: 'Indefinite Leave to Remain (ILR)', detail: 'Settlement applications — checking your qualifying period, absences and requirements before you apply.' },
  { title: 'British citizenship', detail: 'Naturalisation and registration applications, from eligibility to the ceremony.' },
  { title: 'Asylum & protection', detail: 'Advice and applications for asylum and humanitarian protection, handled with care and confidentiality.' },
];

export interface Checklist {
  id: string;
  title: string;
  firm: FirmKey;
  intro: string;
  items: string[];
}

export const CHECKLISTS: Checklist[] = [
  {
    id: 'spouse-visa',
    title: 'Spouse visa',
    firm: 'law',
    intro: 'The documents most spouse visa applications need. Bring originals to your consultation — Jawad will check them before anything is filed.',
    items: [
      'Valid passports for you and your partner',
      'Proof of your relationship — marriage certificate, photos, messages, joint bills',
      'Your partner’s immigration status in the UK',
      'Proof of income and employment (usually 6 months of payslips and bank statements)',
      'Proof of accommodation in the UK',
      'English language test result (A1 or above, if required)',
      'Tuberculosis test result (if your country is listed)',
    ],
  },
  {
    id: 'skilled-worker',
    title: 'Skilled Worker visa',
    firm: 'law',
    intro: 'The documents most Skilled Worker applications need.',
    items: [
      'Certificate of Sponsorship (CoS) reference number from your employer',
      'Your job title, salary and SOC code from the job offer',
      'Valid passport and any previous UK visas',
      'English language test result (if required)',
      'Proof of funds to support yourself (if your sponsor is not certifying maintenance)',
      'Criminal record certificate (for certain jobs)',
      'Tuberculosis test result (if your country is listed)',
    ],
  },
  {
    id: 'ilr',
    title: 'Indefinite Leave to Remain (ILR)',
    firm: 'law',
    intro: 'The documents most ILR applications need. Dates matter here — your qualifying period and absences are checked first.',
    items: [
      'Valid passport and all previous UK visas / BRPs',
      'Evidence of your full qualifying period in the UK',
      'A list of all absences from the UK during that period',
      'Life in the UK test pass certificate',
      'English language test result (B1 or above)',
      'Proof of income or employment (route-dependent)',
      'Any Home Office letters about your status',
    ],
  },
  {
    id: 'self-assessment',
    title: 'Self Assessment tax return',
    firm: 'accountancy',
    intro: 'What to bring so your tax return can be prepared accurately and on time.',
    items: [
      'Your Unique Taxpayer Reference (UTR)',
      'Records of all income for the tax year — invoices, payslips, bank statements',
      'Records of business expenses with receipts',
      'P60 / P45 and any benefits or pension statements',
      'Rental income and expenses (if you let property)',
      'Details of any capital gains (for example, selling property or shares)',
      'Student loan and Gift Aid details, if any',
    ],
  },
  {
    id: 'company-accounts',
    title: 'Company accounts',
    firm: 'accountancy',
    intro: 'What to bring so your company accounts and Corporation Tax return can be prepared.',
    items: [
      'Your company number and registered office address',
      'Last year’s accounts and tax return (if you have them)',
      'Bookkeeping records — sales, purchases and bank statements',
      'Payroll records and directors’ loan account details',
      'VAT returns filed during the year',
      'Any HMRC or Companies House letters',
      'Details of dividends paid to directors',
    ],
  },
];

export const FAQS: { q: string; a: string }[] = [
  {
    q: 'Is Jawad a solicitor?',
    a: 'No. Jawad Hussain is an IAA-registered immigration adviser (Level 1 Immigration and Level 1 Asylum and Protection, registration 003Nz00000SE4RpIAL) and a financial accountant (AFA MIPA, Associate member of the Institute of Financial Accountants). He is not a solicitor, and he does not present himself as one.',
  },
  {
    q: 'What does IAA Level 1 mean?',
    a: 'The Immigration Advice Authority (IAA) regulates immigration advisers in the UK. Level 1 covers advice and applications for immigration and asylum — the work Adam Law Chambers does. Your adviser’s registration can be checked with the IAA.',
  },
  {
    q: 'Which office do I come to — 17A or 17B?',
    a: 'Both practices are in the same building: 17 Roding House, 2 Cambridge Road, Barking IG11 8NL. Suite 17A is Adam Financial Accountants (accounts and tax). Suite 17B is Adam Law Chambers (immigration). If you are not sure which one you need, see the Immigration and Accountancy pages, or call the office and we will point you to the right suite.',
  },
  {
    q: 'What happens in a first consultation?',
    a: 'Jawad listens to your situation, checks your documents, explains your options honestly — including when the answer is that an application is not the right step — and confirms the fee in writing before any work starts. There are no hidden charges.',
  },
  {
    q: 'How much does it cost?',
    a: 'Fees depend on the work involved, so they are confirmed in writing after your first consultation, before anything is filed. You will know the full fixed fee in advance.',
  },
  {
    q: 'What languages do you speak?',
    a: 'English, Hindi, Urdu, Pashto, Dari, Farsi and Punjabi. Tell us your preferred language when you book, and we will arrange it.',
  },
  {
    q: 'Where are you based, and when are you open?',
    a: '17 Roding House, 2 Cambridge Road, Barking, London IG11 8NL, Monday to Friday, 12:00 PM – 10:00 PM. Call 020 3930 0063 or WhatsApp +44 7345 567095.',
  },
  {
    q: 'Can I book by WhatsApp?',
    a: 'Yes. Use the booking form on the Contact page or message +44 7345 567095 directly with your name, which firm you need (17A or 17B) and a good time to call you back.',
  },
];

/** FAQs shown on the Immigration page (a subset of FAQS). */
export const IMMIGRATION_FAQS: { q: string; a: string }[] = FAQS.filter((f) =>
  [
    'Is Jawad a solicitor?',
    'What does IAA Level 1 mean?',
    'Which office do I come to — 17A or 17B?',
    'What happens in a first consultation?',
    'How much does it cost?',
    'What languages do you speak?',
  ].includes(f.q),
);

/** Key UK tax dates — standard deadlines. Your own dates may differ;
 *  Jawad confirms them for your business at your consultation. */
export const TAX_DATES: { date: string; what: string }[] = [
  { date: '5 April', what: 'The tax year ends.' },
  { date: '31 July', what: 'Second Self Assessment payment on account is due.' },
  { date: '31 January', what: 'Self Assessment tax return must be filed online, and any balancing payment made.' },
  { date: '9 months after your year end', what: 'Limited company accounts are due at Companies House.' },
  { date: '9 months and 1 day after your year end', what: 'Corporation Tax is due to HMRC.' },
  { date: '1 month and 7 days after each VAT quarter', what: 'Your VAT return must be filed and the VAT paid.' },
];
