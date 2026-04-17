'use client';

import { motion } from 'motion/react';
import styles from './UseCases.module.css';

const CASES = [
  { icon: '📬', text: 'J\'ai reçu un recommandé, c\'est quoi ce truc ?' },
  { icon: '🏠', text: 'Mon propriétaire veut augmenter mon loyer' },
  { icon: '📝', text: 'La CAF me demande de remplir un formulaire' },
  { icon: '💰', text: 'Je comprends rien à mon avis d\'imposition' },
  { icon: '👨‍👩‍👧', text: 'Je gère les papiers de mes parents' },
  { icon: '🎓', text: 'C\'est mon premier bail / premier logement' },
];

export default function UseCases() {
  return (
    <section className={`${styles.section} section section-dark`}>
      <div className={styles.blob} aria-hidden />
      <div className="container">
        <motion.div
          className={styles.head}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className={styles.eyebrow}>
            <span>📊</span><span>41% des Français concernés</span>
          </div>
          <h2 className={styles.title}>
            Ce courrier qui traîne sur votre table ? 30 secondes et c'est réglé.
          </h2>
          <p className={styles.subtitle}>
            41% des Français sont confrontés à des textes administratifs qu'ils ne comprennent pas.
            Vous n'êtes plus seul.
          </p>
        </motion.div>

        <div className={styles.grid}>
          {CASES.map((item, i) => (
            <motion.div
              key={item.text}
              className={styles.case}
              initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{
                duration: 0.6,
                delay: 0.05 * i,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <span className={styles.caseIcon} aria-hidden>{item.icon}</span>
              <p className={styles.caseText}>{item.text}</p>
              <span className={styles.arrow} aria-hidden>→</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
