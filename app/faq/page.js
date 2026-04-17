import FAQPage from '@/components/pages/FAQPage';
import { FAQ_DATA } from '@/components/pages/faqData';

export const metadata = {
  title: 'Questions fréquentes — Papiers Faciles',
  description:
    'Tout savoir sur Papiers Faciles : comment ça marche, quels documents, prix, résiliation, fiabilité. Les réponses aux questions les plus posées.',
  alternates: { canonical: '/faq' },
  openGraph: {
    title: 'FAQ — Papiers Faciles',
    description: 'Les réponses aux questions les plus posées.',
    url: 'https://papiersfaciles.com/faq',
  },
};

export default function Page() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ_DATA.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <FAQPage />
    </>
  );
}
