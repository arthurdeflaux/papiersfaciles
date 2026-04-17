import HowItWorks from '@/components/pages/HowItWorks';

export const metadata = {
  title: 'Comment fonctionne Papiers Faciles — Analysez vos courriers en 3 étapes',
  description:
    'Prenez une photo, laissez l\'IA analyser, recevez un guide clair en 30 secondes. Voici comment Papiers Faciles simplifie vos documents administratifs.',
  alternates: { canonical: '/comment-ca-marche' },
  openGraph: {
    title: 'Comment ça marche — Papiers Faciles',
    description: '3 étapes, 30 secondes, zéro prise de tête.',
    url: 'https://papiersfaciles.com/comment-ca-marche',
  },
};

export default function Page() {
  return <HowItWorks />;
}
