import Hero from '@/components/home/Hero';
import Features from '@/components/home/Features';
import UseCases from '@/components/home/UseCases';
import Pricing from '@/components/home/Pricing';
import FinalCTA from '@/components/home/FinalCTA';

const webAppJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'Papiers Faciles',
  url: 'https://papiersfaciles.com',
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Web',
  description:
    'Papiers Faciles analyse vos documents administratifs en 30 secondes et vous dit exactement quoi faire.',
  offers: {
    '@type': 'Offer',
    price: '1.99',
    priceCurrency: 'EUR',
  },
  inLanguage: 'fr-FR',
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppJsonLd) }}
      />
      <Hero />
      <Features />
      <UseCases />
      <Pricing />
      <FinalCTA />
    </>
  );
}
