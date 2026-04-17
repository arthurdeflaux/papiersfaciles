import GuideArticle from '@/components/guide/GuideArticle';

export const metadata = {
  title: 'Comprendre son bail d\'habitation : le guide complet',
  description:
    'Clauses essentielles, durée, loyer, charges, dépôt de garantie, préavis, droits du propriétaire : on décode chaque partie du bail en français simple.',
  alternates: { canonical: '/guide/comprendre-bail-habitation' },
};

const SECTIONS = [
  {
    id: 'cest-quoi',
    title: 'Ce qu\'est un bail d\'habitation (et ce qu\'il protège)',
    content: (
      <>
        <p>
          Le bail (ou « contrat de location ») est le document qui formalise la location d'un
          logement entre un propriétaire (le bailleur) et un locataire. Pour une résidence
          principale, il est encadré par la <strong>loi du 6 juillet 1989</strong>, qui protège
          fortement le locataire : elle fixe la durée minimale, les clauses interdites, les motifs
          de résiliation.
        </p>
        <p>
          Un bail signé par les deux parties vous donne un vrai pouvoir juridique. Sans bail écrit,
          vos droits sont plus difficiles à faire valoir — exigez toujours un écrit.
        </p>
      </>
    ),
  },
  {
    id: 'duree',
    title: 'La durée et le renouvellement',
    content: (
      <>
        <ul>
          <li>
            <strong>3 ans</strong> si le bailleur est un particulier.
          </li>
          <li>
            <strong>6 ans</strong> si le bailleur est une personne morale (SCI, société).
          </li>
          <li>
            <strong>1 an minimum</strong> pour une location meublée (9 mois pour un étudiant).
          </li>
        </ul>
        <p>
          À la fin du bail, il se <strong>reconduit automatiquement</strong> si personne ne donne
          congé. Le propriétaire ne peut pas vous mettre dehors sans motif valable (vente à votre
          profit, reprise pour lui-même ou un proche, motif légitime et sérieux).
        </p>
      </>
    ),
  },
  {
    id: 'loyer-charges',
    title: 'Loyer, charges et révisions',
    content: (
      <>
        <h3>Le loyer</h3>
        <p>
          Librement fixé entre les parties, sauf dans les zones tendues où il est encadré (Paris,
          Lille, plusieurs grandes métropoles). Il est payable d'avance, souvent au début du mois.
          Le bail précise le jour d'échéance.
        </p>

        <h3>Les charges</h3>
        <p>
          Les « charges locatives » récupérables sont limitées par décret (entretien des parties
          communes, eau froide, ascenseur, petites réparations). Tout le reste reste à la charge
          du propriétaire. Deux options dans le bail :
        </p>
        <ul>
          <li>
            <strong>Provisions sur charges</strong> : vous payez chaque mois un acompte,
            régularisé une fois par an.
          </li>
          <li>
            <strong>Forfait</strong> (meublé surtout) : un montant fixe, pas de régularisation
            possible.
          </li>
        </ul>

        <h3>La révision annuelle</h3>
        <p>
          Le loyer ne peut être augmenté qu'une fois par an, à la date prévue, et uniquement selon
          l'<strong>indice IRL</strong> (Indice de Référence des Loyers). Si le bail ne prévoit pas
          cette révision, le loyer reste fixe.
        </p>
        <div className="callout">
          Formule : (loyer actuel × IRL du trimestre de référence) / IRL précédent. L'INSEE publie
          l'indice chaque trimestre.
        </div>
      </>
    ),
  },
  {
    id: 'depot-garantie',
    title: 'Dépôt de garantie (la « caution »)',
    content: (
      <>
        <ul>
          <li>
            <strong>1 mois de loyer hors charges</strong> maximum pour un logement non meublé.
          </li>
          <li>
            <strong>2 mois</strong> pour un meublé.
          </li>
          <li>
            Versé à la signature, restitué sous <strong>1 mois</strong> après la remise des clés
            (ou 2 mois s'il y a des retenues).
          </li>
        </ul>
        <p>
          Le propriétaire ne peut retenir que ce qui est <strong>justifié par des factures</strong>{' '}
          ou par un état des lieux de sortie défavorable par rapport à l'état d'entrée. Pas de
          justificatifs = restitution intégrale.
        </p>
      </>
    ),
  },
  {
    id: 'resiliation',
    title: 'Résiliation et préavis',
    content: (
      <>
        <h3>Si c\'est vous qui partez</h3>
        <ul>
          <li>
            <strong>3 mois</strong> de préavis en général.
          </li>
          <li>
            <strong>1 mois</strong> en zone tendue (grandes agglomérations), en cas de mutation,
            perte d'emploi, raisons de santé, premier CDI, bénéficiaires de minima sociaux.
          </li>
          <li>
            Toujours par lettre recommandée avec AR, remise en main propre contre récépissé, ou
            acte d'huissier.
          </li>
        </ul>

        <h3>Si c\'est le propriétaire qui donne congé</h3>
        <ul>
          <li>Préavis de <strong>6 mois</strong>.</li>
          <li>Uniquement en fin de bail.</li>
          <li>Avec un motif légalement recevable (vente, reprise, motif légitime).</li>
        </ul>
      </>
    ),
  },
  {
    id: 'droits-devoirs',
    title: 'Ce que le propriétaire peut — ou ne peut pas — faire',
    content: (
      <>
        <p><strong>Il peut :</strong></p>
        <ul>
          <li>Faire visiter le logement en cas de vente ou de départ (2h/jour ouvré max).</li>
          <li>Faire des travaux nécessaires (réparations urgentes, mise aux normes).</li>
          <li>Demander une régularisation justifiée de charges.</li>
        </ul>
        <p><strong>Il ne peut pas :</strong></p>
        <ul>
          <li>Venir sans prévenir ou sans votre accord.</li>
          <li>Vous interdire d'avoir un animal (sauf chien catégorisé).</li>
          <li>Exiger plus que la caution légale ou des mois d'avance abusifs.</li>
          <li>Vous expulser sans jugement.</li>
          <li>Couper l'eau, l'électricité ou changer les serrures en cas d'impayé.</li>
        </ul>
        <div className="callout callout-warn">
          En cas de conflit, tentez toujours un courrier recommandé amiable avant toute action.
          L'ADIL (Agence Départementale d'Information sur le Logement) donne des conseils
          gratuits.
        </div>
      </>
    ),
  },
];

export default function Page() {
  return (
    <GuideArticle
      title="Comprendre son bail d'habitation : le guide complet"
      lede="Durée, loyer, charges, dépôt de garantie, préavis, droits et devoirs du bailleur : tout ce qu'il faut savoir pour lire et comprendre son bail."
      readingTime={7}
      lastUpdated="17 avril 2026"
      documentType="un bail d'habitation"
      sections={SECTIONS}
    />
  );
}
