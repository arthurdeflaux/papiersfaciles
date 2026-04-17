import GuideArticle from '@/components/guide/GuideArticle';

export const metadata = {
  title: 'Comment lire et comprendre son bulletin de paie',
  description:
    'Salaire brut vs net, cotisations, net imposable, congés : on décode chaque ligne de votre fiche de paie et ce qu\'il faut vérifier chaque mois.',
  alternates: { canonical: '/guide/comprendre-bulletin-de-paie' },
};

const SECTIONS = [
  {
    id: 'structure',
    title: 'La structure d\'un bulletin de paie',
    content: (
      <>
        <p>
          Depuis 2018, le bulletin de paie est simplifié et normalisé. Il se lit toujours dans le
          même ordre, de haut en bas :
        </p>
        <ol>
          <li><strong>En-tête</strong> : identité employeur et salarié, période.</li>
          <li><strong>Salaire brut</strong> : ce que vous « coûtez » avant cotisations.</li>
          <li><strong>Cotisations sociales</strong> regroupées par grande catégorie.</li>
          <li><strong>Net à payer avant impôt</strong>.</li>
          <li><strong>Prélèvement à la source</strong>.</li>
          <li><strong>Net payé</strong> (ce que vous recevez sur votre compte).</li>
          <li><strong>Cumuls annuels</strong> : totaux depuis le 1er janvier.</li>
        </ol>
      </>
    ),
  },
  {
    id: 'brut-vs-net',
    title: 'Salaire brut, net à payer, net à payer avant impôt : les 3 montants clés',
    content: (
      <>
        <h3>Le salaire brut</h3>
        <p>
          C'est le montant inscrit dans votre contrat de travail. Il sert de référence pour
          calculer les cotisations, la retraite, le chômage, les indemnités de rupture.
        </p>

        <h3>Le net à payer avant impôt sur le revenu</h3>
        <p>
          Le brut moins toutes les cotisations sociales salariales. C'est ce montant qu'il faut
          déclarer à la CAF et aux impôts si on vous le demande.
        </p>

        <h3>Le net payé</h3>
        <p>
          Ce qui arrive réellement sur votre compte bancaire : net avant impôt{' '}
          <em>moins</em> le prélèvement à la source.
        </p>
        <div className="callout">
          <strong>Règle rapide :</strong> un salaire brut de 2 000 € donne environ 1 560 € net
          avant impôt pour un cadre non, légèrement plus bas pour un cadre.
        </div>
      </>
    ),
  },
  {
    id: 'cotisations',
    title: 'Les cotisations, expliquées simplement',
    content: (
      <>
        <p>
          Environ 22% de votre brut part en cotisations salariales (c'est vous qui payez). Votre
          employeur paie en plus ~42% de votre brut en cotisations patronales. Ces sommes
          financent :
        </p>
        <ul>
          <li>
            <strong>Santé - Maladie</strong> : vos remboursements Sécu, indemnités maladie,
            maternité.
          </li>
          <li>
            <strong>Retraite</strong> : base (Sécu) + complémentaire (Agirc-Arrco pour les
            salariés du privé).
          </li>
          <li>
            <strong>Assurance chômage</strong> : votre future indemnisation France Travail en cas
            de perte d'emploi.
          </li>
          <li>
            <strong>CSG / CRDS</strong> : contributions destinées à résorber la dette sociale.
          </li>
          <li>
            <strong>Prévoyance et mutuelle</strong> (si votre entreprise en propose).
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 'net-imposable',
    title: 'Le net imposable — à ne pas confondre',
    content: (
      <>
        <p>
          Le « net imposable » ou « net fiscal » est le montant retenu par les impôts pour
          calculer votre impôt sur le revenu. Il est <strong>légèrement supérieur</strong> au net
          avant impôt car une partie de la CSG et la CRDS ne sont pas déductibles.
        </p>
        <p>
          C'est ce chiffre (cumulé sur l'année) qui apparaît en pré-rempli dans votre déclaration
          d'impôts en mai.
        </p>
      </>
    ),
  },
  {
    id: 'conges-et-rtt',
    title: 'Congés, RTT, heures supplémentaires',
    content: (
      <>
        <p>
          Le bas du bulletin indique vos compteurs :
        </p>
        <ul>
          <li><strong>CP pris / CP restants</strong> : congés payés de l'année (25 jours ouvrés).</li>
          <li><strong>RTT</strong> : jours acquis et posés.</li>
          <li><strong>Heures supplémentaires</strong> et leur majoration (25% ou 50%).</li>
        </ul>
        <p>
          <strong>À surveiller</strong> : les congés ont une date limite de prise (souvent le 31
          mai de l'année suivante). Passé ce délai, ils peuvent être perdus selon votre convention.
        </p>
      </>
    ),
  },
  {
    id: 'que-verifier',
    title: 'Ce qu\'il faut vérifier chaque mois',
    content: (
      <>
        <ul>
          <li>Le <strong>nombre d'heures</strong> travaillées et le salaire brut correspondent au contrat.</li>
          <li>Les <strong>primes</strong>, <strong>tickets restaurant</strong>, <strong>remboursements</strong> sont bien présents.</li>
          <li>Le <strong>taux de prélèvement à la source</strong> est cohérent avec votre situation.</li>
          <li>Les <strong>compteurs de congés</strong> correspondent à ce que vous avez réellement posé.</li>
        </ul>
        <div className="callout callout-warn">
          Une erreur ? Signalez-la à votre service paie par écrit (mail suffit), conservez la trace.
          Vous avez <strong>3 ans</strong> pour réclamer un rappel de salaire.
        </div>
      </>
    ),
  },
];

export default function Page() {
  return (
    <GuideArticle
      title="Comment lire et comprendre son bulletin de paie"
      lede="Salaire brut, net à payer, cotisations, net imposable, congés : chaque partie expliquée en français simple, et ce qu'il faut vérifier à chaque fois."
      readingTime={6}
      lastUpdated="17 avril 2026"
      documentType="un bulletin de paie"
      sections={SECTIONS}
    />
  );
}
