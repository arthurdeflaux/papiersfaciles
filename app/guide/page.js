import Link from 'next/link';
import Reveal from '@/components/Reveal';
import styles from './guide-index.module.css';

export const metadata = {
  title: 'Guides pratiques — Papiers Faciles',
  description:
    'Tous nos guides pour comprendre et gérer vos documents administratifs : avis d\'imposition, mise en demeure, CAF, bail, URSSAF, bulletin de paie, et plus.',
  alternates: { canonical: '/guide' },
};

const GUIDES = [
  {
    slug: 'comprendre-avis-imposition',
    title: 'Comprendre son avis d\'imposition',
    description: 'Revenu fiscal, nombre de parts, taux : chaque ligne expliquée.',
    icon: '💰',
    time: 5,
  },
  {
    slug: 'mise-en-demeure-que-faire',
    title: 'Que faire quand on reçoit une mise en demeure',
    description: 'Vos droits, comment contester, modèle de lettre.',
    icon: '📬',
    time: 6,
  },
  {
    slug: 'remplir-declaration-caf',
    title: 'Remplir sa déclaration trimestrielle CAF',
    description: 'Quels revenus déclarer, cases à cocher, erreurs à éviter.',
    icon: '📝',
    time: 5,
  },
  {
    slug: 'comprendre-bulletin-de-paie',
    title: 'Lire et comprendre son bulletin de paie',
    description: 'Brut, net, cotisations, net imposable, congés.',
    icon: '💼',
    time: 6,
  },
  {
    slug: 'comprendre-bail-habitation',
    title: 'Comprendre son bail d\'habitation',
    description: 'Durée, loyer, charges, dépôt de garantie, préavis.',
    icon: '🏠',
    time: 7,
  },
  {
    slug: 'courrier-urssaf-que-faire',
    title: 'J\'ai reçu un courrier de l\'URSSAF',
    description: 'Appel, relance, mise en demeure, contrainte : que faire.',
    icon: '📄',
    time: 6,
  },
  {
    slug: 'releve-charges-copropriete',
    title: 'Comprendre son relevé de charges de copropriété',
    description: 'Charges générales, spéciales, régularisation, contestation.',
    icon: '🏢',
    time: 5,
  },
  {
    slug: 'contester-facture',
    title: 'Contester une facture',
    description: 'Quand, comment, modèle de lettre prêt à envoyer.',
    icon: '🧾',
    time: 5,
  },
  {
    slug: 'formulaire-mdph',
    title: 'Remplir un dossier MDPH',
    description: 'Certificat médical, projet de vie, pièces à fournir.',
    icon: '🦽',
    time: 7,
  },
  {
    slug: 'augmentation-loyer',
    title: 'Augmentation de loyer : est-ce légal ?',
    description: 'Indice IRL, encadrement des loyers, comment contester.',
    icon: '📈',
    time: 6,
  },
];

export default function GuideIndexPage() {
  return (
    <section className={styles.section}>
      <div className={styles.bgBlob} aria-hidden />
      <div className="container">
        <Reveal>
          <div className="eyebrow"><span>📚</span><span>Tous nos guides</span></div>
        </Reveal>
        <Reveal delay={0.1}>
          <h1 className={styles.title}>Les guides qui vous sortent du flou.</h1>
        </Reveal>
        <Reveal delay={0.2}>
          <p className={styles.lede}>
            Dix guides pratiques pour gérer les documents administratifs qui reviennent le plus
            souvent. En français simple, avec les actions concrètes à mener.
          </p>
        </Reveal>

        <div className={styles.grid}>
          {GUIDES.map((guide, i) => (
            <Reveal key={guide.slug} delay={0.05 * (i + 1)} y={20}>
              <Link href={`/guide/${guide.slug}`} className={styles.card}>
                <span className={styles.cardIcon} aria-hidden>{guide.icon}</span>
                <h2 className={styles.cardTitle}>{guide.title}</h2>
                <p className={styles.cardDesc}>{guide.description}</p>
                <span className={styles.cardMeta}>⏱️ {guide.time} min · Lire le guide →</span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
