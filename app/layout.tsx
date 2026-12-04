import type { Metadata } from 'next';
import './globals.css';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { SITE_URL } from '@/lib/site';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Jawad Hussain — Immigration Adviser & Financial Accountant, Barking, London',
    template: '%s | Jawad Hussain',
  },
  description:
    'Jawad Hussain AFA MIPA — IAA-registered immigration adviser and financial accountant in Barking, London. Adam Financial Accountants (Suite 17A) and Adam Law Chambers (Suite 17B), 17 Roding House, 2 Cambridge Road, Barking IG11 8NL.',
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
