import GuideArticle from '@/components/guide/GuideArticle';

export const metadata = {
  title: 'Mon propriétaire veut augmenter mon loyer : est-ce légal ?',
  description:
    'Quand un bailleur peut-il augmenter le loyer ? L\'indice IRL, l\'encadrement des loyers, comment contester. Modèle de lettre inclus.',
  alternates: { canonical: '/guide/augmentation-loyer' },
};

const SECTIONS = [
  {
    id: 'regle-de-base',
    title: 'La règle de base : le loyer ne peut pas augmenter n\'importe quand',
    content: (
      <>
        <p>
          En cours de bail, le loyer ne peut être augmenté <strong>qu'une seule fois par an</strong>,
          à la date anniversaire du contrat, et <strong>uniquement si le bail le prévoit</strong>{' '}
          (clause de révision).
        </p>
        <p>
          L'augmentation ne peut pas être arbitraire : elle est plafonnée par l'évolution de
          l'<strong>Indice de Référence des Loyers (IRL)</strong> publié par l'INSEE.
        </p>
        <div className="callout">
          Si votre bail ne contient pas de <strong>clause d'indexation</strong> explicite, le
          loyer reste fixe pendant toute la durée du bail, même si le propriétaire vous en
          réclame une.
        </div>
      </>
    ),
  },
  {
    id: 'indice-irl',
    title: 'L\'indice IRL, comment ça marche',
    content: (
      <>
        <p>
          L'IRL est publié chaque trimestre par l'INSEE et reflète l'évolution des prix à la
          consommation. La révision du loyer suit la formule :
        </p>
        <blockquote>
          Nouveau loyer = Loyer actuel × (IRL du trimestre de référence / IRL du même trimestre
          de l'année précédente)
        </blockquote>
        <p>
          Exemple : loyer de 800 €, IRL T1 2026 = 145,17, IRL T1 2025 = 142,10. Nouveau loyer =
          800 × 145,17 / 142,10 = <strong>817,27 €</strong>.
        </p>
        <p>
          Le bail précise le trimestre de référence (souvent le trimestre de signature). Si le
          propriétaire ne révise pas à la date anniversaire, il a <strong>1 an</strong> pour le
          faire — passé ce délai, la révision est perdue pour l'année.
        </p>
      </>
    ),
  },
  {
    id: 'encadrement',
    title: 'L\'encadrement des loyers en zones tendues',
    content: (
      <>
        <p>
          Dans certaines grandes villes (Paris, Lille, Lyon, Bordeaux, Montpellier, etc.), les
          loyers sont <strong>encadrés</strong> : le propriétaire doit respecter un loyer de
          référence et un loyer maximum fixés par arrêté préfectoral.
        </p>
        <p>
          Pour vérifier si votre logement est concerné et quel est le loyer maximum autorisé,
          consultez le site officiel <a href="https://www.service-public.fr" rel="noopener">
          service-public.fr</a> ou l'observatoire local des loyers.
        </p>
        <p>
          Si votre loyer dépasse le plafond, vous pouvez demander sa <strong>diminution</strong> —
          avec rattrapage rétroactif.
        </p>
      </>
    ),
  },
  {
    id: 'cas-d-augmentation',
    title: 'Les cas où l\'augmentation est permise',
    content: (
      <>
        <ul>
          <li>
            <strong>Révision annuelle IRL</strong> : chaque année à la date anniversaire, si le
            bail le prévoit.
          </li>
          <li>
            <strong>Travaux d'amélioration</strong> : le bailleur peut demander une hausse s'il a
            réalisé des travaux qui améliorent le confort du logement (pas une simple réfection).
            L'augmentation doit être proportionnée au coût des travaux.
          </li>
          <li>
            <strong>Loyer sous-évalué à la relocation</strong> : en zone tendue, uniquement si le
            loyer précédent était anormalement bas par rapport au marché, et dans la limite
            de l'encadrement.
          </li>
          <li>
            <strong>Renouvellement de bail (locations vides)</strong> : tous les 3 ans (ou 6 ans
            si bailleur SCI), possible si le loyer est sous-évalué — avec justificatifs d'au
            moins 3 loyers comparables dans le voisinage.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 'contester',
    title: 'Comment contester une augmentation abusive',
    content: (
      <>
        <ol>
          <li>
            <strong>Vérifiez le bail</strong> : contient-il une clause d'indexation ? Le trimestre
            de référence est-il respecté ?
          </li>
          <li>
            <strong>Recalculez vous-même</strong> l'augmentation avec la bonne formule IRL sur
            service-public.fr.
          </li>
          <li>
            <strong>Écrivez au propriétaire</strong> (lettre recommandée avec AR) pour contester
            et demander un retour au loyer précédent.
          </li>
          <li>
            En cas de désaccord, saisissez la <strong>Commission Départementale de Conciliation
            (CDC)</strong> — gratuite, souvent efficace.
          </li>
          <li>
            Si la CDC n'aboutit pas, saisissez le <strong>juge des contentieux de la protection</strong>{' '}
            au tribunal judiciaire.
          </li>
        </ol>
        <div className="callout callout-warn">
          En attendant la résolution, continuez à payer le <strong>loyer initial</strong>{' '}
          (pas le nouveau). N'arrêtez jamais de payer, vous risquez une procédure pour impayé.
        </div>
      </>
    ),
  },
  {
    id: 'modele',
    title: 'Modèle de lettre de contestation',
    content: (
      <>
        <blockquote>
          Madame, Monsieur,
          <br /><br />
          Je fais suite à votre courrier du [date] m'informant d'une augmentation du loyer de mon
          logement situé [adresse] à compter du [date], portant le loyer mensuel de XX € à YY €.
          <br /><br />
          Cette augmentation me paraît non conforme [aux clauses du bail / à l'encadrement des
          loyers applicable dans la commune / à l'évolution de l'indice IRL] pour les raisons
          suivantes : [détailler].
          <br /><br />
          Je vous invite à bien vouloir reprendre le calcul de la révision et à me faire parvenir
          un décompte conforme. À défaut, je saisirai la Commission Départementale de Conciliation.
          <br /><br />
          Dans cette attente, je continuerai à m'acquitter du loyer initial de XX € jusqu'à
          accord amiable ou décision.
          <br /><br />
          Je vous prie d'agréer, Madame, Monsieur, l'expression de mes salutations distinguées.
        </blockquote>
      </>
    ),
  },
];

export default function Page() {
  return (
    <GuideArticle
      title="Mon propriétaire veut augmenter mon loyer : est-ce légal ?"
      lede="Quand un bailleur peut augmenter, comment calculer avec l'indice IRL, ce que dit l'encadrement des loyers, et comment contester si l'augmentation est abusive."
      readingTime={6}
      lastUpdated="17 avril 2026"
      documentType="une notification d'augmentation de loyer"
      sections={SECTIONS}
    />
  );
}
