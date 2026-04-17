import GuideArticle from '@/components/guide/GuideArticle';

export const metadata = {
  title: 'Comment comprendre son avis d\'imposition',
  description:
    'Revenu fiscal de référence, nombre de parts, taux, montant : on vous explique chaque ligne de votre avis d\'imposition et ce qu\'il faut vérifier.',
  alternates: { canonical: '/guide/comprendre-avis-imposition' },
  openGraph: {
    title: 'Comprendre son avis d\'imposition — guide simple',
    description: 'Chaque ligne expliquée. Que faire en cas d\'erreur.',
    url: 'https://papiersfaciles.com/guide/comprendre-avis-imposition',
  },
};

const SECTIONS = [
  {
    id: 'cest-quoi',
    title: 'C\'est quoi exactement un avis d\'imposition ?',
    content: (
      <>
        <p>
          L'avis d'imposition est le document officiel que la DGFiP (Direction générale des
          finances publiques) vous envoie chaque année, généralement entre août et septembre. Il
          récapitule vos revenus de l'année précédente et l'impôt qui en découle.
        </p>
        <p>
          Deux cas de figure : soit vous avez un <strong>impôt à payer</strong> (complément à régler
          en fin d'année), soit vous avez un <strong>remboursement</strong> (vous avez trop versé
          via le prélèvement à la source). L'avis sert aussi de justificatif dans beaucoup de
          démarches : dossier de location, bourse, aides sociales, crédit immobilier.
        </p>
        <div className="callout">
          <strong>Même sans impôt à payer, gardez-le précieusement.</strong> Le « revenu fiscal de
          référence » est demandé partout.
        </div>
      </>
    ),
  },
  {
    id: 'les-lignes-cles',
    title: 'Les lignes clés, une par une',
    content: (
      <>
        <h3>Revenu fiscal de référence (RFR)</h3>
        <p>
          C'est votre revenu « au sens fiscal » de l'année. On l'utilise pour décider si vous avez
          droit à certaines aides (bourse, prime d'activité, aide au logement, exonérations
          locales). Il ne correspond pas à ce que vous avez touché réellement : certains revenus
          non imposables ou des abattements sont inclus.
        </p>

        <h3>Nombre de parts</h3>
        <p>
          Le système du quotient familial : 1 part par adulte, 0,5 part par enfant (1 part à partir
          du 3e). Les parents isolés, les personnes en situation de handicap et certaines
          situations donnent droit à des parts supplémentaires.
        </p>

        <h3>Montant de l'impôt</h3>
        <p>
          C'est ce que vous <em>devez</em> sur l'année. Mais grâce au prélèvement à la source, vous
          en avez déjà payé une grande partie mois après mois. L'avis fait la différence : solde à
          régler ou remboursement à recevoir.
        </p>

        <h3>Taux de prélèvement à la source</h3>
        <p>
          Le pourcentage qui sera prélevé sur vos revenus l'année suivante. Vérifiez qu'il est
          cohérent avec votre situation (nouveau job, séparation, naissance). Vous pouvez le
          modifier sur impots.gouv.fr en cours d'année si votre situation change.
        </p>
      </>
    ),
  },
  {
    id: 'que-verifier',
    title: 'Que vérifier en priorité',
    content: (
      <>
        <ul>
          <li>
            <strong>Le montant des revenus déclarés</strong> correspond-il à vos bulletins de paie,
            retraites, revenus fonciers ?
          </li>
          <li>
            <strong>Les réductions et crédits d'impôt</strong> (dons, emploi à domicile,
            garde d'enfant, travaux) sont-ils bien pris en compte ?
          </li>
          <li>
            <strong>La composition du foyer</strong> est-elle à jour (enfants à charge, rattachement
            d'un étudiant) ?
          </li>
          <li>
            <strong>Le taux de prélèvement</strong> est-il cohérent avec vos revenus actuels ?
          </li>
        </ul>
        <div className="callout callout-warn">
          Une erreur dans vos revenus ? Pas de panique. Vous avez jusqu'à <strong>2 ans</strong>{' '}
          pour demander une correction ou un dégrèvement.
        </div>
      </>
    ),
  },
  {
    id: 'si-erreur',
    title: 'Que faire si le montant semble incorrect',
    content: (
      <>
        <ol>
          <li>
            Connectez-vous à <a href="https://impots.gouv.fr" rel="noopener">impots.gouv.fr</a>{' '}
            avec vos identifiants.
          </li>
          <li>
            Rubrique « Corriger ma déclaration en ligne » (disponible jusqu'à fin décembre pour la
            déclaration de l'année en cours).
          </li>
          <li>
            Si la période est passée : faire une <strong>réclamation</strong>, toujours depuis
            votre espace en ligne (menu « Je signale une erreur »). Vous avez jusqu'au 31 décembre
            de la 2e année suivant l'avis.
          </li>
          <li>
            Conservez tous les justificatifs : bulletins, attestations, factures.
          </li>
        </ol>
      </>
    ),
  },
  {
    id: 'paiement',
    title: 'Comment payer s\'il y a un solde',
    content: (
      <>
        <p>
          Le paiement se fait en ligne ou par prélèvement automatique. Si le montant dépasse 300€,
          il est prélevé automatiquement en plusieurs fois (en septembre, octobre, novembre,
          décembre). En dessous, paiement en une fois.
        </p>
        <p>
          En cas de difficulté, <strong>ne laissez jamais traîner</strong> : demandez un délai de
          paiement via votre espace. Les agents sont plutôt souples si vous les contactez
          rapidement.
        </p>
        <div className="callout">
          Les <strong>dates clés</strong> figurent en haut à droite de l'avis. Notez-les.
        </div>
      </>
    ),
  },
];

export default function Page() {
  return (
    <GuideArticle
      title="Comment comprendre son avis d'imposition"
      lede="Revenu fiscal de référence, nombre de parts, impôt dû, taux de prélèvement : chaque ligne expliquée en français simple, et ce qu'il faut vérifier."
      readingTime={5}
      lastUpdated="17 avril 2026"
      documentType="un avis d'imposition"
      sections={SECTIONS}
    />
  );
}
