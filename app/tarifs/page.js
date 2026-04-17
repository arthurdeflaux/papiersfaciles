import TarifsPage from '@/components/pages/TarifsPage';

export const metadata = {
  title: 'Tarifs Papiers Faciles — Essai gratuit 7 jours, puis 1,99€/mois',
  description:
    'Moins cher qu\'un café. Plus rapide qu\'un coup de fil. Profitez de 7 jours gratuits, puis 1,99€/mois. Résiliable en 1 clic.',
  alternates: { canonical: '/tarifs' },
  openGraph: {
    title: 'Tarifs — Papiers Faciles',
    description: '1,99€/mois. 7 jours gratuits. Sans engagement.',
    url: 'https://papiersfaciles.com/tarifs',
  },
};

export default function Page() {
  return <TarifsPage />;
}
