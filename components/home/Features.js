'use client';

import { motion } from 'motion/react';
import CountUp from '@/components/CountUp';
import styles from './Features.module.css';

const FEATURES = [
  {
    icon: '🔍',
    title: 'Résumé en français simple',
    text: 'Zéro jargon, zéro prise de tête. Vous comprenez votre document comme si un ami vous l\'expliquait.',
  },
  {
    icon: '✅',
    title: 'Cases à cocher expliquées',
    text: 'Vous ne savez pas quoi cocher dans un formulaire ? On vous dit quelle case vous concerne, avec des exemples concrets.',
  },
  {
    icon: '📎',
    title: 'Documents à fournir',
    text: 'La liste exacte des pièces à joindre, où les trouver, et des astuces pratiques.',
  },
  {
    icon: '✍️',
    title: 'Réponses prêtes à envoyer',
    text: 'Besoin de contester, demander un délai ? Un modèle de courrier prêt à copier.',
  },
  {
    icon: '🚨',
    title: 'Détection d\'urgence',
    text: 'Les délais, les risques, les conséquences si vous ne faites rien. Vous savez ce qui compte.',
  },
  {
    icon: '📋',
    title: 'Guide étape par étape',
    text: 'Suivez les étapes dans l\'ordre, comme une recette. Ne vous cassez plus la tête.',
  },
];

export default function Features() {
  return (
    <section className={`${styles.section} section`}>
      <div className="container">
        <motion.div
          className={styles.head}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="eyebrow"><span>✨</span><span>Tout ce qu'il vous faut</span></div>
          <h2 className={styles.title}>
            <CountUp to={30} suffix="&nbsp;secondes" /> pour tout comprendre.
          </h2>
          <p className={styles.subtitle}>
            On ne traduit pas juste votre document. On vous dit quoi faire, dans quel ordre, avec
            les mots justes.
          </p>
        </motion.div>

        <div className={styles.grid}>
          {FEATURES.map((feature, i) => (
            <motion.article
              key={feature.title}
              className={styles.card}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.6,
                delay: (i % 3) * 0.08 + Math.floor(i / 3) * 0.12,
                ease: [0.16, 1, 0.3, 1],
              }}
              whileHover={{ y: -4 }}
            >
              <div className={styles.icon} aria-hidden>{feature.icon}</div>
              <h3 className={styles.cardTitle}>{feature.title}</h3>
              <p className={styles.cardText}>{feature.text}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
