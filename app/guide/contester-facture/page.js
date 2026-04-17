import GuideArticle from '@/components/guide/GuideArticle';

export const metadata = {
  title: 'Comment contester une facture : guide et modèle de lettre',
  description:
    'Dans quels cas contester une facture, la procédure à suivre, à qui envoyer, et un modèle de lettre de contestation prêt à copier.',
  alternates: { canonical: '/guide/contester-facture' },
};

const SECTIONS = [
  {
    id: 'quand-contester',
    title: 'Dans quels cas contester une facture',
    content: (
      <>
        <p>Vous pouvez contester toute facture qui vous paraît anormale. Les motifs les plus fréquents :</p>
        <ul>
          <li>
            <strong>Erreur de montant</strong> : tarif non conforme au devis, quantité incorrecte,
            double facturation.
          </li>
          <li>
            <strong>Prestation non réalisée</strong> ou partiellement réalisée (travaux inachevés,
            abonnement non activé).
          </li>
          <li>
            <strong>Qualité non conforme</strong> (service défectueux, bien endommagé).
          </li>
          <li>
            <strong>Facturation de services non commandés</strong> (vente forcée, option cachée).
          </li>
          <li>
            <strong>Application de conditions non contractuelles</strong> (prix différent du
            devis, pénalités non prévues).
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 'procedure',
    title: 'La procédure étape par étape',
    content: (
      <>
        <ol>
          <li>
            <strong>Rassemblez vos preuves</strong> : contrat, devis, échanges de mails, photos,
            factures précédentes. Plus vous en avez, mieux c'est.
          </li>
          <li>
            <strong>Contactez d'abord le service client</strong> par mail ou téléphone — notez le
            nom de l'interlocuteur et la date. C'est souvent suffisant pour régler un malentendu.
          </li>
          <li>
            Si rien ne bouge, envoyez une <strong>lettre recommandée avec accusé de réception</strong>.
            C'est à ce moment que la démarche devient juridiquement « officielle ».
          </li>
          <li>
            Donnez un <strong>délai raisonnable</strong> (15 à 30 jours) pour une réponse.
          </li>
          <li>
            En cas de refus, saisissez le <strong>médiateur du secteur</strong> (énergie, télécom,
            assurance, banque — ils sont obligatoires et gratuits).
          </li>
          <li>
            Dernier recours : le <strong>tribunal judiciaire</strong> (tribunal de proximité jusqu'à
            10 000 €), sans avocat obligatoire.
          </li>
        </ol>
        <div className="callout">
          <strong>À savoir :</strong> en attendant la résolution, vous pouvez{' '}
          <strong>consigner</strong> la somme contestée (la mettre de côté sur un compte dédié) ou
          ne payer que la part non contestée en le précisant par écrit.
        </div>
      </>
    ),
  },
  {
    id: 'delais',
    title: 'Les délais à respecter',
    content: (
      <>
        <ul>
          <li>
            <strong>Électricité / gaz</strong> : contestation possible pendant{' '}
            <strong>5 ans</strong> après la facture.
          </li>
          <li>
            <strong>Eau</strong> : <strong>2 ans</strong>.
          </li>
          <li>
            <strong>Téléphonie / Internet</strong> : <strong>1 an</strong>.
          </li>
          <li>
            <strong>Facture entre professionnels et consommateurs</strong> : en général{' '}
            <strong>2 ans</strong> (C. consommation).
          </li>
        </ul>
        <p>
          <strong>Ne tardez jamais trop</strong> : plus vous agissez vite, plus vos arguments ont
          de poids, et plus vous évitez les relances et les frais de recouvrement.
        </p>
      </>
    ),
  },
  {
    id: 'modele-lettre',
    title: 'Modèle de lettre de contestation',
    content: (
      <>
        <blockquote>
          Madame, Monsieur,
          <br /><br />
          J'ai reçu de votre part une facture n° [référence] en date du [date], d'un montant de XX €,
          que je conteste formellement pour les raisons suivantes.
          <br /><br />
          [Exposez précisément le motif : ex. « Le tarif appliqué ne correspond pas au devis signé
          le [date], joint en copie à ce courrier. » Ou bien : « La prestation facturée n'a pas
          été réalisée : je n'ai jamais reçu l'équipement livré. »]
          <br /><br />
          Je vous demande par conséquent de bien vouloir :
          <br />- Annuler ou corriger cette facture,
          <br />- M'adresser sous 15 jours une facture conforme ou un avoir correspondant.
          <br /><br />
          Dans l'attente de votre réponse, je me réserve le droit, à défaut de règlement amiable,
          de saisir le médiateur compétent ou les juridictions appropriées.
          <br /><br />
          Veuillez trouver ci-joint : [liste des pièces jointes].
          <br /><br />
          Je vous prie d'agréer, Madame, Monsieur, l'expression de mes salutations distinguées.
        </blockquote>
        <div className="callout callout-warn">
          Envoyez toujours en <strong>lettre recommandée avec accusé de réception</strong>. Gardez
          une copie signée de votre lettre et l'accusé.
        </div>
      </>
    ),
  },
];

export default function Page() {
  return (
    <GuideArticle
      title="Comment contester une facture : guide et modèle de lettre"
      lede="Facture trop élevée, prestation non réalisée, doublon : on vous explique comment contester efficacement, à qui l'envoyer, et on vous donne le modèle de lettre prêt à copier."
      readingTime={5}
      lastUpdated="17 avril 2026"
      documentType="une facture contestée"
      sections={SECTIONS}
    />
  );
}
