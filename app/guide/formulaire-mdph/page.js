import GuideArticle from '@/components/guide/GuideArticle';

export const metadata = {
  title: 'Comment remplir un dossier MDPH : guide simplifié',
  description:
    'Pièces à fournir, cases à cocher, certificat médical, projet de vie, délais de traitement : on vous explique comment remplir le dossier MDPH sans se tromper.',
  alternates: { canonical: '/guide/formulaire-mdph' },
};

const SECTIONS = [
  {
    id: 'a-quoi-sert',
    title: 'Le dossier MDPH : à quoi sert-il ?',
    content: (
      <>
        <p>
          La MDPH (Maison Départementale des Personnes Handicapées) est le guichet unique pour
          toutes les demandes liées au handicap : allocation adulte handicapé (AAH), prestation de
          compensation (PCH), carte mobilité inclusion (CMI), reconnaissance RQTH, orientation
          médico-sociale, aides à la scolarité.
        </p>
        <p>
          Le dossier unique <strong>Cerfa n° 15692*01</strong> couvre toutes ces demandes. Vous
          cochez ce que vous demandez et vous remplissez les parties correspondantes.
        </p>
      </>
    ),
  },
  {
    id: 'pieces-a-fournir',
    title: 'Les pièces à fournir',
    content: (
      <>
        <ul>
          <li>
            <strong>Le formulaire Cerfa 15692*01</strong> complété et signé.
          </li>
          <li>
            <strong>Un certificat médical Cerfa 15695*01</strong> daté de moins de 6 mois,
            rempli par votre médecin traitant (ou spécialiste).
          </li>
          <li>
            <strong>Une photocopie de la pièce d'identité</strong> (ou titre de séjour).
          </li>
          <li>
            <strong>Un justificatif de domicile</strong> de moins de 3 mois.
          </li>
          <li>
            Pour l'AAH : <strong>l'avis d'imposition</strong> du foyer.
          </li>
          <li>
            Tous les <strong>bilans médicaux, comptes-rendus d'hospitalisation, ordonnances</strong>{' '}
            utiles pour appuyer la demande.
          </li>
        </ul>
        <div className="callout">
          Plus le dossier est <strong>étayé médicalement</strong>, plus l'évaluation est rapide et
          juste. N'hésitez pas à joindre plusieurs documents médicaux.
        </div>
      </>
    ),
  },
  {
    id: 'certificat-medical',
    title: 'Le certificat médical — la pièce la plus importante',
    content: (
      <>
        <p>
          Il doit être rempli par un médecin qui vous connaît bien (traitant ou spécialiste). Les
          champs principaux :
        </p>
        <ul>
          <li>
            <strong>Vos antécédents</strong> et pathologies actuelles.
          </li>
          <li>
            <strong>Les limitations fonctionnelles</strong> au quotidien : déplacements, toilette,
            habillage, repas, communication, travail.
          </li>
          <li>
            <strong>Les traitements en cours</strong> et l'évolution prévisible.
          </li>
        </ul>
        <p>
          Demandez au médecin de <strong>détailler</strong> : les formulations courtes (« troubles
          anxieux ») passent mal. Décrire concrètement (« crises paniques plusieurs fois par
          semaine empêchant les transports en commun ») aide énormément à l'évaluation.
        </p>
      </>
    ),
  },
  {
    id: 'projet-de-vie',
    title: 'Rédiger le « projet de vie »',
    content: (
      <>
        <p>
          C'est la partie libre où vous expliquez <strong>votre situation et vos besoins avec vos
          propres mots</strong>. Facultative mais très importante : c'est la seule partie où
          l'évaluateur entend votre voix à vous.
        </p>
        <p>
          Structurez-le en trois parties simples :
        </p>
        <ol>
          <li>
            <strong>Ma situation actuelle</strong> : mon quotidien, mes difficultés, l'impact sur
            ma vie sociale, familiale, professionnelle.
          </li>
          <li>
            <strong>Ce dont j'ai besoin</strong> : aides humaines, aménagement du logement, aide
            financière, reconnaissance pour le travail.
          </li>
          <li>
            <strong>Mes projets et objectifs</strong> : ce que je souhaite mettre en place dans les
            prochaines années.
          </li>
        </ol>
        <div className="callout">
          Si écrire est difficile pour vous, demandez à un proche ou à une <strong>assistante
          sociale</strong>. Les CCAS et France Services accompagnent gratuitement.
        </div>
      </>
    ),
  },
  {
    id: 'delais',
    title: 'Délais de traitement et suite',
    content: (
      <>
        <p>
          La MDPH dispose d'un délai légal de <strong>4 mois</strong> pour rendre sa décision. En
          pratique, comptez <strong>4 à 10 mois</strong> selon les départements.
        </p>
        <p>
          Vous recevez soit :
        </p>
        <ul>
          <li>Une <strong>notification d'accord</strong> avec la durée et les montants accordés.</li>
          <li>Une <strong>notification de rejet</strong> motivée.</li>
          <li>Un <strong>accusé de réception</strong> intermédiaire (le dossier est en cours).</li>
        </ul>
        <p>
          En cas de rejet ou de décision insuffisante, vous avez <strong>2 mois</strong> pour faire
          un <strong>recours administratif préalable obligatoire (RAPO)</strong> — une lettre
          argumentée à la MDPH. Si elle maintient sa position, vous pouvez saisir le pôle social
          du tribunal judiciaire.
        </p>
      </>
    ),
  },
  {
    id: 'conseils',
    title: 'Conseils pratiques',
    content: (
      <>
        <ul>
          <li>
            <strong>Faites des copies de tout</strong> avant d'envoyer : dossier, certificat
            médical, pièces. Vous en aurez besoin si ça se perd ou pour un renouvellement.
          </li>
          <li>
            <strong>Envoyez en recommandé avec AR</strong> pour avoir une trace de la date
            d'envoi.
          </li>
          <li>
            Anticipez le <strong>renouvellement</strong> : refaites le dossier{' '}
            <strong>6 mois avant</strong> la fin de vos droits.
          </li>
          <li>
            Les associations (APF France Handicap, AFM-Téléthon, Unapei, etc.) accompagnent
            gratuitement.
          </li>
        </ul>
      </>
    ),
  },
];

export default function Page() {
  return (
    <GuideArticle
      title="Comment remplir un dossier MDPH : guide simplifié"
      lede="Pièces à fournir, certificat médical, projet de vie, délais : on vous explique comment préparer un dossier solide pour maximiser vos chances d'obtenir les aides."
      readingTime={7}
      lastUpdated="17 avril 2026"
      documentType="un formulaire MDPH"
      sections={SECTIONS}
    />
  );
}
