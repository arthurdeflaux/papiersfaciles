import ContactPage from '@/components/pages/ContactPage';

export const metadata = {
  title: 'Contact — Papiers Faciles',
  description:
    'Une question, une suggestion, un bug ? Écrivez-nous, on répond sous 24h.',
  alternates: { canonical: '/contact' },
};

export default function Page() {
  return <ContactPage />;
}
