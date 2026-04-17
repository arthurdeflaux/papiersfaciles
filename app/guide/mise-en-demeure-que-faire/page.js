import GuideArticle from '@/components/guide/GuideArticle';

export const metadata = {
  title: 'J\'ai reçu une mise en demeure — que faire ?',
  description:
    'Une mise en demeure est arrivée chez vous ? Voici ce qu\'il faut faire, vos droits, comment contester, et un modèle de lettre de réponse.',
  alternates: { canonical: '/guide/mise-en-demeure-que-faire' },
  openGraph: {
    title: 'Mise en demeure — que faire concrètement',
    description: 'Vos droits, comment contester, modèle de lettre.',
    url: 'https://papiersfaciles.com/guide/mise-en-demeure-que-faire',
  },
};

const SECTIONS = [
  {
    id: 'definition',
    title: 'Une mise en demeure, c\'est quoi au juste ?',
    content: (
      <>
        <p>
          Une mise en demeure est un courrier officiel qui vous demande formellement de faire
          quelque chose dans un délai précis : payer une somme, restituer un bien, exécuter une
          obligation contractuelle. Elle est souvent envoyée par <strong>lettre recommandée avec
          accusé de réception</strong>, ce qui lui donne sa force juridique.
        </p>
        <p>
          Elle peut venir d'un créancier, d'un fournisseur, d'un bailleur, d'un organisme
          (URSSAF, impôts, CAF), ou d'un avocat. Ce n'est <strong>pas</strong> un jugement : rien
          n'a encore été décidé par un tribunal. C'est un avertissement avant d'éventuelles suites.
        </p>
      </>
    ),
  },
  {
    id: 'faut-il-paniquer',
    title: 'Faut-il paniquer ?',
    content: (
      <>
        <p>
          Non, mais ne l'ignorez pas. Une mise en demeure est un signal sérieux : elle marque le
          départ d'une procédure. Si vous ne réagissez pas dans le délai imparti (souvent 8 à
          30 jours), l'expéditeur peut :
        </p>
        <ul>
          <li>Saisir la justice (tribunal, juge de proximité).</li>
          <li>Obtenir une injonction de payer.</li>
          <li>Engager une procédure de saisie.</li>
          <li>Appliquer des pénalités ou intérêts de retard.</li>
        </ul>
        <div className="callout callout-alert">
          <strong>La règle d'or :</strong> répondez <em>toujours</em>, même si c'est pour contester
          ou demander un délai. Le silence est la pire des réponses.
        </div>
      </>
    ),
  },
  {
    id: 'vos-droits',
    title: 'Vos droits face à une mise en demeure',
    content: (
      <>
        <p>
          Vous avez le droit :
        </p>
        <ul>
          <li>
            <strong>De contester</strong> si vous estimez la demande injustifiée (montant erroné,
            prescription, vice de procédure).
          </li>
          <li>
            <strong>De demander un échéancier</strong> si vous ne pouvez pas payer d'un coup.
          </li>
          <li>
            <strong>De demander des justificatifs</strong> : un créancier doit pouvoir prouver ce
            qu'il vous réclame.
          </li>
          <li>
            <strong>De vérifier la prescription</strong> : certaines dettes se prescrivent au bout
            de 2 ans (crédits à la conso, loyers d'habitation) ou 5 ans. Passé ce délai, le
            créancier ne peut plus vous forcer à payer.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 'comment-repondre',
    title: 'Comment répondre concrètement',
    content: (
      <>
        <ol>
          <li>
            <strong>Lisez attentivement</strong> : quel est le motif, le montant demandé, le
            délai, l'expéditeur exact.
          </li>
          <li>
            <strong>Rassemblez les pièces</strong> : contrat, factures, échanges de mails, preuves
            de paiement.
          </li>
          <li>
            <strong>Répondez par lettre recommandée avec AR</strong> dans le délai. Jamais par
            simple mail ou SMS — aucune valeur juridique.
          </li>
          <li>
            <strong>Gardez une copie</strong> de tout ce que vous envoyez et recevez.
          </li>
        </ol>
      </>
    ),
  },
  {
    id: 'modele-lettre',
    title: 'Modèle de lettre de réponse',
    content: (
      <>
        <h3>Pour contester</h3>
        <blockquote>
          Madame, Monsieur,
          <br /><br />
          Par courrier recommandé du [date], vous me mettez en demeure de [payer XX €/exécuter XX].
          <br /><br />
          Je conteste formellement cette demande pour les raisons suivantes : [exposer les faits
          précisément, citer les pièces jointes].
          <br /><br />
          Vous trouverez en pièces jointes [liste des justificatifs]. Je vous demande de bien
          vouloir retirer cette mise en demeure et m'adresser une confirmation écrite.
          <br /><br />
          À défaut de réponse satisfaisante sous 30 jours, je saisirai les autorités compétentes.
          <br /><br />
          Veuillez agréer, Madame, Monsieur, l'expression de mes salutations distinguées.
        </blockquote>

        <h3>Pour demander un délai</h3>
        <blockquote>
          Madame, Monsieur,
          <br /><br />
          Suite à votre courrier du [date], je prends acte de votre demande de paiement de XX €.
          <br /><br />
          Pour des raisons [personnelles/financières que vous pouvez détailler], il m'est
          impossible de régler cette somme en une seule fois dans le délai imparti.
          <br /><br />
          Je vous propose un échelonnement sur X mois, soit XX € par mois à compter du [date].
          <br /><br />
          Je reste à votre disposition pour en discuter et vous prie d'agréer, Madame, Monsieur,
          l'expression de mes salutations distinguées.
        </blockquote>
        <div className="callout">
          Envoyez toujours en <strong>lettre recommandée avec accusé de réception (LRAR)</strong>.
          Comptez environ 5 € chez La Poste.
        </div>
      </>
    ),
  },
];

export default function Page() {
  return (
    <GuideArticle
      title="Que faire quand on reçoit une mise en demeure"
      lede="Pas de panique. On vous explique ce que c'est, vos droits, comment contester ou demander un délai, et on vous donne un modèle de lettre prêt à utiliser."
      readingTime={6}
      lastUpdated="17 avril 2026"
      documentType="une mise en demeure"
      sections={SECTIONS}
    />
  );
}
