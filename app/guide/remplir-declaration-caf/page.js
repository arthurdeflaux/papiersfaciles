import GuideArticle from '@/components/guide/GuideArticle';

export const metadata = {
  title: 'Comment remplir sa déclaration trimestrielle CAF',
  description:
    'Quels revenus déclarer à la CAF, quelles cases cocher, et que se passe-t-il si on oublie. Le guide simple pour ne plus se tromper.',
  alternates: { canonical: '/guide/remplir-declaration-caf' },
};

const SECTIONS = [
  {
    id: 'a-quoi-sert',
    title: 'À quoi sert la déclaration trimestrielle ?',
    content: (
      <>
        <p>
          La déclaration trimestrielle de ressources permet à la CAF de calculer le montant exact
          de vos aides (RSA, Prime d'activité, Allocation Adulte Handicapé, Allocation Logement).
          Sans elle, vos droits sont interrompus.
        </p>
        <p>
          Elle doit être faite <strong>tous les 3 mois</strong>, en ligne sur{' '}
          <a href="https://caf.fr" rel="noopener">caf.fr</a> ou via l'appli « Caf - Mon Compte ».
          Vous recevez une notification quand elle est à faire.
        </p>
      </>
    ),
  },
  {
    id: 'quels-revenus',
    title: 'Quels revenus faut-il déclarer',
    content: (
      <>
        <p>
          Vous devez déclarer <strong>tous les revenus perçus dans les 3 mois</strong> concernés,
          pour vous et votre conjoint le cas échéant :
        </p>
        <ul>
          <li>
            <strong>Salaires et traitements</strong> : montants <em>nets avant prélèvement à la
            source</em> (en haut du bulletin, pas le net à payer). Intérim, CDD, CDI,
            auto-entrepreneur, tout compte.
          </li>
          <li>
            <strong>Indemnités France Travail (ex-Pôle emploi)</strong>.
          </li>
          <li>
            <strong>Indemnités journalières</strong> de Sécurité sociale (arrêt maladie,
            maternité).
          </li>
          <li>
            <strong>Pensions et retraites</strong>.
          </li>
          <li>
            <strong>Pensions alimentaires reçues</strong>.
          </li>
          <li>
            <strong>Bénéfices auto-entrepreneurs / BIC / BNC</strong> (le chiffre d'affaires, pas
            le bénéfice net pour le RSA — attention à la ligne demandée).
          </li>
          <li>
            <strong>Revenus fonciers</strong> (locations).
          </li>
          <li>
            <strong>Capitaux, intérêts, dividendes</strong>.
          </li>
        </ul>
        <div className="callout callout-warn">
          Les aides de la CAF (allocations logement, RSA, prime d'activité, AAH) ne se déclarent{' '}
          <strong>pas</strong> — la CAF les connaît déjà.
        </div>
      </>
    ),
  },
  {
    id: 'cases-expliquees',
    title: 'Les cases à cocher, expliquées une par une',
    content: (
      <>
        <h3>Situation familiale</h3>
        <p>
          Vous êtes en couple ? Cochez oui, même si vous n'êtes ni mariés ni pacsés : la CAF
          considère toute vie de couple stable (concubinage) comme un foyer.
        </p>

        <h3>Enfant(s) à charge</h3>
        <p>
          Déclarez tout changement : naissance, départ d'un enfant majeur, garde alternée, arrivée
          d'un enfant dans le foyer.
        </p>

        <h3>Activité professionnelle</h3>
        <p>
          Si vous avez démarré, arrêté ou changé de situation pro (CDI → CDD, chômage, temps
          partiel), il faut le signaler. La CAF recalcule alors votre situation.
        </p>

        <h3>Ressources du trimestre</h3>
        <p>
          Additionnez chaque type de revenu pour les 3 mois demandés. Ne saisissez pas le montant
          mensuel : la CAF demande le <strong>total trimestriel</strong>.
        </p>
      </>
    ),
  },
  {
    id: 'si-oublie',
    title: 'Que se passe-t-il si on oublie ou si on se trompe',
    content: (
      <>
        <p>
          Si vous <strong>oubliez</strong> la déclaration, vos aides sont suspendues jusqu'à la
          régularisation. Vous pouvez toujours déclarer en retard, vos droits seront recalculés
          rétroactivement.
        </p>
        <p>
          Si vous vous <strong>trompez</strong> (oubli d'un revenu, mauvais montant), corrigez dès
          que possible depuis votre espace CAF. Une erreur honnête entraîne un simple ajustement
          (trop-perçu à rembourser ou aide complémentaire à recevoir). Un oubli volontaire peut
          entraîner une sanction pour fraude.
        </p>
        <div className="callout">
          <strong>Un doute ?</strong> Appelez le 3230 (CAF) ou utilisez le chat sur caf.fr. Mieux
          vaut demander qu'envoyer une info incorrecte.
        </div>
      </>
    ),
  },
  {
    id: 'aide-en-ligne',
    title: 'Où trouver de l\'aide',
    content: (
      <>
        <ul>
          <li>
            Le site officiel : <a href="https://caf.fr" rel="noopener">caf.fr</a> (guides par
            situation, simulateurs d'aides).
          </li>
          <li>
            Le <strong>3230</strong>, du lundi au vendredi (numéro non surtaxé).
          </li>
          <li>
            Votre CAF locale — prenez RDV en ligne si besoin d'un accompagnement.
          </li>
          <li>
            Les <strong>France Services</strong> à côté de chez vous : des agents aident
            gratuitement à remplir les démarches CAF.
          </li>
        </ul>
      </>
    ),
  },
];

export default function Page() {
  return (
    <GuideArticle
      title="Comment remplir sa déclaration trimestrielle CAF"
      lede="À quoi sert la déclaration, quels revenus déclarer exactement, les cases qui piègent le plus, et que faire en cas d'erreur."
      readingTime={5}
      lastUpdated="17 avril 2026"
      documentType="une déclaration CAF à remplir"
      sections={SECTIONS}
    />
  );
}
