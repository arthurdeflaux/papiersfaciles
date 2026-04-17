'use client';

import { motion } from 'motion/react';
import Link from 'next/link';
import styles from './Pricing.module.css';

const FEATURES = [
  '10 documents analysés par mois',
  'Résumé en français simple',
  'Modèles de réponse prêts à envoyer',
  'Cases à cocher expliquées',
  'Documents à fournir détaillés',
  'Détection automatique d\'urgence',
  'Guide étape par étape',
  'Historique de vos analyses',
];

export default function Pricing() {
  return (
    <section id="tarifs" className={`${styles.section} section`}>
      <div className="container">
        <motion.div
          className={styles.head}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="eyebrow"><span>💶</span><span>Un prix juste</span></div>
          <h2 className={styles.title}>Moins cher qu'un café.</h2>
          <p className={styles.subtitle}>Votre assistant papiers, pour le prix d'un café.</p>
        </motion.div>

        <motion.div
          className={styles.cardWrap}
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className={styles.glow} aria-hidden />
          <div className={styles.card}>
            <div className={styles.ribbon}>⚡ 7 jours gratuits</div>
            <h3 className={styles.planName}>Essentiel</h3>
            <div className={styles.priceRow}>
              <span className={styles.price}>1,99€</span>
              <span className={styles.per}>/ mois</span>
            </div>
            <p className={styles.tagline}>
              Essai gratuit 7 jours · Sans engagement · Résiliable en 1 clic
            </p>

            <ul className={styles.features}>
              {FEATURES.map((f) => (
                <li key={f}><span className={styles.check}>✓</span>{f}</li>
              ))}
            </ul>

            <Link href="#inscription" className={`btn btn-primary ${styles.cta}`}>
              Essayer gratuitement 7 jours
            </Link>

            <p className={styles.note}>
              Aucun paiement pendant l'essai. Plan Famille à 3,99€/mois — illimité, jusqu'à
              4 membres.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
