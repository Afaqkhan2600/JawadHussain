import type { Metadata } from 'next';
import './globals.css';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { SITE_URL } from '@/lib/site';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Jawad Hussain — Immigration Lawyer, Commissioner for Oaths & Accountant, Barking, London',
    template: '%s | Jawad Hussain',
  },
  description:
    'Jawad Hussain — Immigration Lawyer, Commissioner for Oaths and Accountant in Barking, London. IAA-registered immigration adviser (Level 1 Immigration and Level 1 Asylum and Protection, registration 003Nz00000SE4RpIAL), AFA MIPA. 17 Roding House, 2 Cambridge Road, Barking IG11 8NL.',
  alternates: { canonical: SITE_URL },
  openGraph: {
    siteName: 'Jawad Hussain — jawadhussain.co.uk',
    type: 'website',
    locale: 'en_GB',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
