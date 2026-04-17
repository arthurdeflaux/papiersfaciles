import GuideArticle from '@/components/guide/GuideArticle';

export const metadata = {
  title: 'Comment comprendre son relevé de charges de copropriété',
  description:
    'Charges générales, charges spéciales, appels de fonds, régularisation : on décode votre relevé pour que vous sachiez ce que vous payez et pourquoi.',
  alternates: { canonical: '/guide/releve-charges-copropriete' },
};

const SECTIONS = [
  {
    id: 'structure',
    title: 'À quoi sert un relevé de charges',
    content: (
      <>
        <p>
          Chaque trimestre (parfois chaque mois), le syndic envoie aux copropriétaires un{' '}
          <strong>appel de fonds</strong>. Il correspond à votre quote-part des dépenses votées en
          assemblée générale : entretien, chauffage collectif, salaire du gardien, honoraires du
          syndic, travaux.
        </p>
        <p>
          Une fois par an, le syndic présente l'<strong>arrêté des comptes</strong> en assemblée
          générale. Si vous avez trop payé, vous êtes remboursé (ou c'est déduit du trimestre
          suivant). Si vous avez sous-payé, un rattrapage vous est demandé.
        </p>
      </>
    ),
  },
  {
    id: 'types-de-charges',
    title: 'Charges générales et charges spéciales',
    content: (
      <>
        <h3>Charges générales</h3>
        <p>
          Elles concernent la conservation, l'entretien et l'administration de la copropriété :
          honoraires du syndic, assurance de l'immeuble, gros travaux, ravalement.
          Elles sont réparties selon les <strong>tantièmes généraux</strong> (votre quote-part de
          propriété).
        </p>

        <h3>Charges spéciales</h3>
        <p>
          Elles financent les équipements et services dont vous bénéficiez vraiment (ascenseur,
          chauffage collectif, eau chaude, nettoyage). Réparties selon des{' '}
          <strong>tantièmes particuliers</strong>, basés sur l'utilité que l'équipement représente
          pour chaque lot.
        </p>
        <div className="callout">
          Si votre appartement est au rez-de-chaussée, vous ne devriez pas (ou très peu) payer
          l'ascenseur.
        </div>
      </>
    ),
  },
  {
    id: 'lire-le-releve',
    title: 'Les lignes du relevé — ce qu\'il faut regarder',
    content: (
      <>
        <ul>
          <li>
            <strong>Période concernée</strong> : trimestre ou mois couvert par l'appel.
          </li>
          <li>
            <strong>Montant total de la copropriété</strong> et votre <strong>quote-part</strong>{' '}
            (en tantièmes et en euros).
          </li>
          <li>
            <strong>Détail par catégorie</strong> : chauffage, eau froide, électricité, entretien,
            assurance, syndic, travaux.
          </li>
          <li>
            <strong>Solde précédent</strong> (un éventuel impayé reporté).
          </li>
          <li>
            <strong>Total à payer</strong> et échéance.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 'verifier',
    title: 'Comment vérifier que les montants sont justes',
    content: (
      <>
        <ol>
          <li>
            Comparez avec le <strong>budget prévisionnel voté en AG</strong>. Les appels de fonds
            ne peuvent pas le dépasser sans nouveau vote (sauf urgence et travaux hors budget).
          </li>
          <li>
            Vérifiez vos <strong>tantièmes</strong> : ils figurent dans le règlement de
            copropriété. Si le total de la copro est de 10 000 €, et que vous avez 250 tantièmes
            sur 10 000, vous payez 250 €, pas 1 000.
          </li>
          <li>
            Traquez les <strong>doublons</strong> : une facture payée deux fois, une régularisation
            déjà passée l'année précédente.
          </li>
          <li>
            Consultez le <strong>grand livre comptable</strong> fourni par le syndic avant l'AG :
            vous avez le droit de le voir.
          </li>
        </ol>
      </>
    ),
  },
  {
    id: 'contester',
    title: 'Contester un appel de charges',
    content: (
      <>
        <p>
          Si un appel de charges vous paraît anormal :
        </p>
        <ol>
          <li>
            <strong>Écrivez au syndic</strong> par lettre recommandée avec AR en exposant
            précisément le problème. Le syndic doit répondre et, si besoin, rectifier.
          </li>
          <li>
            <strong>Demandez les justificatifs</strong> : factures, contrats, procès-verbaux de l'AG
            qui ont voté la dépense.
          </li>
          <li>
            Si aucune solution : saisir le <strong>conseil syndical</strong>, voire le{' '}
            <strong>tribunal judiciaire</strong> (délai : 10 ans après l'AG qui a voté).
          </li>
        </ol>
        <div className="callout callout-warn">
          En attendant la résolution du litige, <strong>continuez à payer</strong> la partie non
          contestée pour éviter les intérêts de retard et une procédure de recouvrement.
        </div>
      </>
    ),
  },
];

export default function Page() {
  return (
    <GuideArticle
      title="Comment comprendre son relevé de charges de copropriété"
      lede="Charges générales vs spéciales, appels de fonds, régularisation : on vous explique comment lire votre relevé, que vérifier, et quoi faire si les montants vous paraissent anormaux."
      readingTime={5}
      lastUpdated="17 avril 2026"
      documentType="un relevé de charges de copropriété"
      sections={SECTIONS}
    />
  );
}
