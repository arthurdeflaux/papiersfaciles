'use client';

import { motion } from 'motion/react';
import { useState } from 'react';
import Link from 'next/link';
import EmailForm from '@/components/EmailForm';
import Reveal from '@/components/Reveal';
import Pricing from '@/components/home/Pricing';
import styles from './TarifsPage.module.css';

const COMPARE = [
  { before: '2 heures sur Google à chercher', after: '30 secondes, c\'est réglé' },
  { before: 'Appeler un avocat à 150€', after: '1,99€/mois, illimité sur le plan Famille' },
  { before: 'Poster sur Facebook et attendre', after: 'Réponse instantanée et fiable' },
  { before: 'Demander à votre cousin', after: 'Plus rapide que votre cousin (et plus fiable)' },
  { before: 'Laisser traîner sur la table', after: '30 secondes et c\'est fini, respirez' },
];

const FAQ_ITEMS = [
  {
    q: 'Est-ce vraiment gratuit 7 jours ?',
    a: 'Oui. Aucun prélèvement pendant les 7 jours d\'essai. Vous n\'avez pas besoin de renseigner votre carte bancaire avant la fin de l\'essai.',
  },
  {
    q: 'Comment résilier ?',
    a: 'Depuis votre compte, en 1 clic. Pas d\'email à envoyer, pas de formulaire, pas de durée minimum. Vous partez quand vous voulez.',
  },
  {
    q: 'Mes documents sont-ils stockés ?',
    a: 'Non. Vos documents sont analysés puis immédiatement supprimés. Seul le résumé de l\'analyse reste dans votre historique — vous pouvez aussi le supprimer à tout moment.',
  },
  {
    q: 'Quelle est la différence entre Essentiel et Famille ?',
    a: 'Le plan Essentiel à 1,99€/mois couvre 10 documents par mois, largement suffisant pour la plupart des gens. Le plan Famille à 3,99€/mois est illimité et permet jusqu\'à 4 membres (vos proches, vos parents). Idéal si vous gérez aussi les papiers de quelqu\'un d\'autre.',
  },
];

export default function TarifsPage() {
  return (
    <>
      <section className={styles.hero}>
        <div className={styles.bgBlob} aria-hidden />
        <div className="container">
          <Reveal>
            <div className="eyebrow"><span>💶</span><span>Tarifs</span></div>
          </Reveal>
          <Reveal delay={0.1}>
            <h1 className={styles.title}>
              Moins cher qu'un café. Plus rapide qu'un coup de fil.
            </h1>
          </Reveal>
          <Reveal delay={0.2}>
            <p className={styles.lede}>
              Un seul plan simple, sans engagement, résiliable en 1 clic. Pas de formules à trois
              colonnes qui rendent dingue. Juste un bon prix pour un bon service.
            </p>
          </Reveal>
        </div>
      </section>

      <Pricing />

      <section className={`${styles.compare} section`}>
        <div className="container">
          <Reveal>
            <div className="eyebrow" style={{ marginBottom: 14 }}>
              <span>🪞</span><span>Avant vs. avec Papiers Faciles</span>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className={styles.compareTitle}>Vous voyez la différence ?</h2>
          </Reveal>
          <div className={styles.compareGrid}>
            {COMPARE.map((row, i) => (
              <motion.div
                key={row.before}
                className={styles.compareRow}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.5,
                  delay: i * 0.07,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                <div className={styles.before}>
                  <span className={styles.cellLabel}>Avant</span>
                  <p>{row.before}</p>
                </div>
                <span className={styles.arrow} aria-hidden>→</span>
                <div className={styles.after}>
                  <span className={styles.cellLabel}>Avec Papiers Faciles</span>
                  <p>{row.after}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className={`${styles.faq} section`}>
        <div className="container-narrow">
          <Reveal>
            <h2 className={styles.faqTitle}>Questions sur les tarifs</h2>
          </Reveal>
          <div className={styles.faqList}>
            {FAQ_ITEMS.map((item, i) => (
              <FAQItem key={item.q} item={item} index={i} />
            ))}
          </div>
        </div>
      </section>

      <section className={`${styles.cta} section section-dark`}>
        <div className={styles.ctaBlob} aria-hidden />
        <div className="container">
          <Reveal>
            <h2 className={styles.ctaTitle}>
              Arrêtez de repousser. Essayez gratuitement.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className={styles.ctaSub}>
              7 jours sans payer. Sans carte. Sans engagement.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <div className={styles.ctaForm}>
              <EmailForm source="tarifs_page" variant="dark" />
            </div>
          </Reveal>
          <Reveal delay={0.3}>
            <Link href="/comment-ca-marche" className="btn btn-ghost" style={{ color: 'var(--color-cream)' }}>
              Comment ça marche →
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}

function FAQItem({ item, index }) {
  const [open, setOpen] = useState(false);
  return (
    <motion.div
      className={styles.faqItem}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
    >
      <button
        type="button"
        className={styles.faqBtn}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        <span>{item.q}</span>
        <span className={`${styles.faqIcon} ${open ? styles.faqIconOpen : ''}`} aria-hidden>+</span>
      </button>
      <motion.div
        className={styles.faqAnswer}
        initial={false}
        animate={{ height: open ? 'auto' : 0, opacity: open ? 1 : 0 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        style={{ overflow: 'hidden' }}
      >
        <p>{item.a}</p>
      </motion.div>
    </motion.div>
  );
}
