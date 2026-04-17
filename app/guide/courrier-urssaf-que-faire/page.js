import GuideArticle from '@/components/guide/GuideArticle';

export const metadata = {
  title: 'J\'ai reçu un courrier de l\'URSSAF : que faire ?',
  description:
    'Appel de cotisation, mise en demeure, contrainte : les différents courriers URSSAF et comment réagir à chacun, les délais et comment contester.',
  alternates: { canonical: '/guide/courrier-urssaf-que-faire' },
};

const SECTIONS = [
  {
    id: 'types-de-courriers',
    title: 'Les 4 types de courriers URSSAF les plus fréquents',
    content: (
      <>
        <h3>1. L\'appel de cotisations</h3>
        <p>
          Le plus courant : l'URSSAF vous réclame les cotisations sociales du trimestre ou du mois.
          C'est normal, il faut juste payer dans les délais (généralement 30 jours).
        </p>

        <h3>2. La lettre de relance</h3>
        <p>
          Arrive si vous n'avez pas payé dans les temps. Des majorations de retard commencent à
          courir. Agissez rapidement : payez ou contactez-les.
        </p>

        <h3>3. La mise en demeure</h3>
        <p>
          Étape plus sérieuse : l'URSSAF vous rappelle formellement votre dette et vous donne un
          dernier délai (souvent 30 jours). Après ce délai, elle peut engager une procédure de
          recouvrement forcée.
        </p>

        <h3>4. La contrainte</h3>
        <p>
          Acte juridique fort : c'est comme un titre exécutoire. Si elle n'est pas contestée dans
          les <strong>15 jours</strong>, l'URSSAF peut faire saisir vos comptes ou vos biens.
          <strong> Ne l'ignorez jamais.</strong>
        </p>
      </>
    ),
  },
  {
    id: 'reagir-a-chaque',
    title: 'Comment réagir à chaque courrier',
    content: (
      <>
        <h3>Appel de cotisations</h3>
        <ul>
          <li>Vérifiez les montants et la période.</li>
          <li>Payez en ligne sur votre espace urssaf.fr.</li>
          <li>En cas de difficulté, demandez un <strong>délai de paiement</strong>.</li>
        </ul>

        <h3>Relance ou mise en demeure</h3>
        <ul>
          <li>Regardez pourquoi vous êtes en retard (échéance oubliée, revenus mal estimés).</li>
          <li>
            Payez tout ou partie et demandez un échéancier pour le reste. L'URSSAF accorde
            couramment 6 à 12 mois.
          </li>
          <li>
            Vérifiez les montants : les majorations peuvent parfois être annulées si c'est votre
            première erreur ou si vous justifiez une difficulté passagère.
          </li>
        </ul>

        <h3>Contrainte</h3>
        <div className="callout callout-alert">
          <strong>15 jours, pas un de plus.</strong> Vous devez soit payer, soit faire{' '}
          <strong>opposition à contrainte</strong> par lettre recommandée avec AR ou en saisissant
          la Commission de recours amiable (CRA) puis le Pôle social du tribunal judiciaire.
        </div>
      </>
    ),
  },
  {
    id: 'contester',
    title: 'Comment contester un courrier URSSAF',
    content: (
      <>
        <p>
          Si vous estimez le courrier injustifié (montant erroné, revenus mal calculés, erreur
          d'identité), vous pouvez contester. Le recours se fait <strong>en deux étapes</strong> :
        </p>
        <ol>
          <li>
            <strong>Commission de Recours Amiable (CRA)</strong> : envoyez un recours par lettre
            recommandée avec AR dans les <strong>2 mois</strong> suivant le courrier. La CRA doit
            répondre dans le mois (silence = rejet).
          </li>
          <li>
            <strong>Pôle social du tribunal judiciaire</strong> : si la CRA rejette ou ne répond
            pas, vous avez 2 mois pour saisir le tribunal. Gratuit, sans avocat obligatoire.
          </li>
        </ol>
        <div className="callout">
          Dans tous les cas, <strong>payez d'abord la part non contestée</strong> pour éviter les
          majorations sur la partie reconnue comme due.
        </div>
      </>
    ),
  },
  {
    id: 'delais',
    title: 'Les délais à retenir',
    content: (
      <>
        <ul>
          <li><strong>30 jours</strong> : pour payer un appel de cotisations.</li>
          <li><strong>1 mois</strong> : délai d'une mise en demeure.</li>
          <li><strong>15 jours</strong> : pour faire opposition à une contrainte. Crucial.</li>
          <li><strong>2 mois</strong> : pour saisir la CRA après un courrier contesté.</li>
          <li><strong>3 ans</strong> : prescription de la plupart des cotisations URSSAF.</li>
        </ul>
      </>
    ),
  },
  {
    id: 'echeancier',
    title: 'Demander un échéancier — modèle rapide',
    content: (
      <>
        <blockquote>
          Madame, Monsieur,
          <br /><br />
          J'ai bien reçu votre courrier du [date] relatif aux cotisations du [période] d'un montant
          de XX €.
          <br /><br />
          En raison de [difficultés financières temporaires / baisse d'activité / imprévu], il
          m'est actuellement impossible de régler cette somme en une seule fois. Je vous sollicite
          l'octroi d'un <strong>échéancier de paiement sur X mois</strong>, soit environ XX € par
          mois à compter du [date].
          <br /><br />
          Je m'engage à respecter scrupuleusement ce calendrier et reste à votre disposition pour
          tout échange.
          <br /><br />
          Je vous prie d'agréer, Madame, Monsieur, l'expression de mes salutations distinguées.
        </blockquote>
        <p>
          À envoyer par courrier recommandé ou via votre espace sur urssaf.fr. La réponse arrive
          sous 15 à 30 jours.
        </p>
      </>
    ),
  },
];

export default function Page() {
  return (
    <GuideArticle
      title="J'ai reçu un courrier de l'URSSAF : que faire ?"
      lede="Appel de cotisations, mise en demeure, contrainte : chaque type de courrier a ses délais et sa façon de réagir. On vous explique tout — et comment contester si besoin."
      readingTime={6}
      lastUpdated="17 avril 2026"
      documentType="un courrier URSSAF"
      sections={SECTIONS}
    />
  );
}
