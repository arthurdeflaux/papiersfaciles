import LegalLayout from '@/components/pages/LegalLayout';

export const metadata = {
  title: 'Conditions générales d\'utilisation — Papiers Faciles',
  description:
    'Conditions générales d\'utilisation du service Papiers Faciles : accès, abonnement, responsabilité, résiliation.',
  alternates: { canonical: '/cgu' },
};

export default function Page() {
  return (
    <LegalLayout title="Conditions générales d'utilisation" lastUpdated="17 avril 2026">
      <h2>1. Objet</h2>
      <p>
        Les présentes conditions générales d'utilisation (les « CGU ») ont pour objet de définir
        les modalités et conditions d'utilisation du service Papiers Faciles, accessible à
        l'adresse <strong>papiersfaciles.com</strong>.
      </p>
      <p>
        En utilisant le service, vous acceptez sans réserve les présentes CGU.
      </p>

      <h2>2. Description du service</h2>
      <p>
        Papiers Faciles est un service en ligne d'analyse et de simplification de documents
        administratifs à l'aide de l'intelligence artificielle. L'utilisateur soumet un document
        (photo, scan ou PDF) et reçoit en retour un résumé en langage clair, les actions à
        entreprendre, les documents à fournir et, le cas échéant, un modèle de réponse.
      </p>
      <p>
        <strong>
          Papiers Faciles est une aide à la compréhension et ne constitue pas un conseil
          juridique.
        </strong>{' '}
        Pour des situations complexes ou à enjeu important, il est recommandé de consulter un
        professionnel du droit.
      </p>

      <h2>3. Inscription et compte</h2>
      <p>
        L'accès au service nécessite la création d'un compte avec une adresse email valide.
        L'utilisateur s'engage à fournir des informations exactes et à préserver la confidentialité
        de ses identifiants.
      </p>

      <h2>4. Abonnement et paiement</h2>
      <p>
        Le service est proposé en formule d'abonnement mensuel :
      </p>
      <ul>
        <li><strong>Essentiel</strong> : 1,99€/mois, jusqu'à 10 documents par mois.</li>
        <li><strong>Famille</strong> : 3,99€/mois, analyses illimitées, jusqu'à 4 membres.</li>
      </ul>
      <p>
        Un essai gratuit de 7 jours est offert à tout nouvel utilisateur, sans obligation d'inscrire
        une carte bancaire. À l'issue de l'essai, l'utilisateur choisit librement de souscrire un
        abonnement ou de ne pas poursuivre.
      </p>

      <h2>5. Résiliation</h2>
      <p>
        L'utilisateur peut résilier son abonnement à tout moment, sans frais, depuis son espace
        personnel. L'accès au service reste actif jusqu'au terme de la période déjà payée. Aucun
        remboursement n'est effectué sur une période entamée, sauf dispositions légales contraires.
      </p>

      <h2>6. Données et confidentialité</h2>
      <p>
        Les documents soumis sont traités pour générer l'analyse et sont <strong>supprimés
        immédiatement</strong> après traitement. Seul le résumé textuel de l'analyse est conservé
        dans l'historique personnel de l'utilisateur, qui peut le supprimer à tout moment.
      </p>
      <p>
        Pour plus d'informations, consultez nos <a href="/mentions-legales">mentions légales</a>.
      </p>

      <h2>7. Responsabilité</h2>
      <p>
        Papiers Faciles met tout en œuvre pour fournir des analyses pertinentes et à jour.
        Toutefois, les analyses sont générées par une intelligence artificielle et peuvent
        comporter des erreurs ou omissions. L'utilisateur reste seul responsable des décisions
        prises sur la base des analyses fournies. Pour toute situation critique, consulter un
        professionnel du droit.
      </p>

      <h2>8. Propriété intellectuelle</h2>
      <p>
        Tous les éléments du service (interface, textes, logo, code) sont la propriété exclusive de
        leur éditeur et sont protégés par le droit d'auteur.
      </p>

      <h2>9. Modification des CGU</h2>
      <p>
        Les présentes CGU peuvent être modifiées à tout moment. Les utilisateurs seront informés de
        toute modification substantielle par email au moins 15 jours avant leur entrée en vigueur.
      </p>

      <h2>10. Loi applicable</h2>
      <p>
        Les présentes CGU sont régies par le droit français. Tout litige relève de la compétence
        des tribunaux français.
      </p>

      <h2>11. Contact</h2>
      <p>
        Pour toute question, écrivez-nous à{' '}
        <a href="mailto:contact@papiersfaciles.com">contact@papiersfaciles.com</a>.
      </p>
    </LegalLayout>
  );
}
