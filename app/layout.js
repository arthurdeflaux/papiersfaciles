import { DM_Sans, DM_Serif_Display } from 'next/font/google';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageTransition from '@/components/PageTransition';
import './globals.css';

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans-google',
  display: 'swap',
});

const dmSerif = DM_Serif_Display({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-serif-google',
  display: 'swap',
});

export const metadata = {
  metadataBase: new URL('https://papiersfaciles.com'),
  title: {
    default: 'Papiers Faciles — Comprenez vos documents administratifs en 30 secondes',
    template: '%s · Papiers Faciles',
  },
  description:
    'Prenez votre courrier en photo. En 30 secondes, Papiers Faciles vous dit ce qu\'il veut dire, ce que vous devez faire, et vous donne les réponses prêtes à envoyer.',
  keywords: [
    'comprendre documents administratifs',
    'simplifier paperasse',
    'aide administrative',
    'analyse courrier IA',
    'mise en demeure',
    'avis imposition',
    'CAF',
    'URSSAF',
  ],
  authors: [{ name: 'Arthur Deflaux' }],
  openGraph: {
    type: 'website',
    locale: 'fr_FR',
    url: 'https://papiersfaciles.com',
    siteName: 'Papiers Faciles',
    title: 'Papiers Faciles — Comprenez vos documents administratifs en 30 secondes',
    description:
      'Prenez votre courrier en photo. En 30 secondes, on vous dit ce qu\'il veut dire et ce que vous devez faire.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Papiers Faciles',
    description: 'Comprenez vos documents administratifs en 30 secondes.',
  },
  robots: { index: true, follow: true },
  alternates: { canonical: '/' },
};

export const viewport = {
  themeColor: '#faf8f4',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr" className={`${dmSans.variable} ${dmSerif.variable}`}>
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
      </head>
      <body style={{ fontFamily: 'var(--font-sans-google), var(--font-sans)' }}>
        <style>{`
          h1, h2, h3, h4 { font-family: var(--font-serif-google), var(--font-serif); }
        `}</style>
        <div className="grain" aria-hidden />
        <Navbar />
        <PageTransition>{children}</PageTransition>
        <Footer />
      </body>
    </html>
  );
}
