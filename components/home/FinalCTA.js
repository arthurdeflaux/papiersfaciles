'use client';

import { motion } from 'motion/react';
import EmailForm from '@/components/EmailForm';
import styles from './FinalCTA.module.css';

export default function FinalCTA() {
  return (
    <section id="inscription" className={`${styles.section} section section-dark`}>
      <div className={styles.blob1} aria-hidden />
      <div className={styles.blob2} aria-hidden />
      <div className="container">
        <motion.div
          className={styles.inner}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className={styles.eyebrow}>
            <span>⚡</span><span>30 secondes. C'est tout ce qu'il faut.</span>
          </div>
          <h2 className={styles.title}>
            Arrêtez de repousser.<br />Réglez ça maintenant.
          </h2>
          <p className={styles.subtitle}>
            Inscrivez-vous. Les premiers inscrits auront 1 mois d'essai gratuit.
          </p>

          <div className={styles.formWrap}>
            <EmailForm
              source="home_final_cta"
              buttonLabel="S'inscrire"
              variant="dark"
              note="On vous écrit dès le lancement. Vos documents ne sont jamais stockés."
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
