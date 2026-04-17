import LegalLayout from '@/components/pages/LegalLayout';

export const metadata = {
  title: 'Mentions légales — Papiers Faciles',
  description: 'Mentions légales de Papiers Faciles : éditeur, hébergeur, données personnelles.',
  alternates: { canonical: '/mentions-legales' },
  robots: { index: true, follow: true },
};

export default function Page() {
  return (
    <LegalLayout title="Mentions légales" lastUpdated="17 avril 2026">
      <h2>Éditeur du site</h2>
      <p>
        Le site <strong>papiersfaciles.com</strong> est édité par <strong>Arthur Deflaux</strong>,
        entrepreneur individuel.
      </p>
      <p>
        Contact : <a href="mailto:contact@papiersfaciles.com">contact@papiersfaciles.com</a>
      </p>

      <h2>Directeur de la publication</h2>
      <p>Arthur Deflaux.</p>

      <h2>Hébergeur</h2>
      <p>
        Le site est hébergé par <strong>Vercel Inc.</strong>, 340 S Lemon Ave #4133, Walnut, CA
        91789, États-Unis. Site&nbsp;: <a href="https://vercel.com" rel="noopener">vercel.com</a>.
      </p>

      <h2>Propriété intellectuelle</h2>
      <p>
        L'ensemble des contenus publiés sur ce site (textes, graphismes, logo, icônes, images, code
        source) sont la propriété exclusive de leur éditeur, sauf mention contraire. Toute
        reproduction, représentation, modification ou adaptation totale ou partielle est interdite
        sans autorisation écrite préalable.
      </p>

      <h2>Données personnelles (RGPD)</h2>
      <p>
        Papiers Faciles collecte uniquement les données strictement nécessaires au bon
        fonctionnement du service : email pour la création de compte et l'authentification,
        historique des analyses si vous choisissez de le conserver.
      </p>
      <p>
        <strong>
          Les documents que vous analysez ne sont jamais stockés. Ils sont traités pour générer
          l'analyse, puis immédiatement supprimés de nos serveurs.
        </strong>
      </p>
      <p>
        Conformément au Règlement Général sur la Protection des Données (RGPD) et à la loi
        Informatique et Libertés, vous disposez d'un droit d'accès, de rectification,
        d'effacement, de limitation, de portabilité et d'opposition sur vos données. Pour exercer
        ces droits, écrivez-nous à{' '}
        <a href="mailto:contact@papiersfaciles.com">contact@papiersfaciles.com</a>.
      </p>

      <h2>Cookies</h2>
      <p>
        Le site utilise uniquement des cookies techniques strictement nécessaires à son
        fonctionnement (session, préférences). Aucun cookie publicitaire ni de pistage tiers n'est
        déposé sans votre consentement.
      </p>

      <h2>Responsabilité</h2>
      <p>
        Papiers Faciles est un outil d'aide à la compréhension des documents administratifs. Les
        analyses fournies ne constituent pas un conseil juridique et ne remplacent pas la
        consultation d'un professionnel du droit pour des situations complexes ou à enjeu
        financier important.
      </p>
    </LegalLayout>
  );
}
