'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import Link from 'next/link';
import EmailForm from '@/components/EmailForm';
import Reveal from '@/components/Reveal';
import { FAQ_DATA } from './faqData';
import styles from './FAQPage.module.css';

export default function FAQPage() {
  return (
    <>
      <section className={styles.hero}>
        <div className={styles.bgBlob} aria-hidden />
        <div className="container-narrow">
          <Reveal>
            <div className="eyebrow"><span>💬</span><span>On répond à tout</span></div>
          </Reveal>
          <Reveal delay={0.1}>
            <h1 className={styles.title}>Questions fréquentes.</h1>
          </Reveal>
          <Reveal delay={0.2}>
            <p className={styles.lede}>
              Une question qui n'est pas ici ? Écrivez-nous à{' '}
              <Link href="/contact" className={styles.link}>contact@papiersfaciles.com</Link>, on
              répond sous 24h.
            </p>
          </Reveal>
        </div>
      </section>

      <section className={`${styles.list} section`}>
        <div className="container-narrow">
          <div className={styles.items}>
            {FAQ_DATA.map((item, i) => (
              <FAQItem key={item.q} item={item} index={i} />
            ))}
          </div>
        </div>
      </section>

      <section className={`${styles.cta} section`}>
        <div className="container-narrow">
          <div className={styles.ctaInner}>
            <Reveal>
              <h2 className={styles.ctaTitle}>On vous a convaincu ?</h2>
              <p className={styles.ctaSub}>7 jours gratuits. Résiliable en 1 clic.</p>
            </Reveal>
            <Reveal delay={0.15}>
              <div className={styles.ctaForm}>
                <EmailForm source="faq" />
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}

function FAQItem({ item, index }) {
  const [open, setOpen] = useState(false);
  return (
    <motion.div
      className={styles.item}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay: index * 0.04, ease: [0.16, 1, 0.3, 1] }}
    >
      <button
        type="button"
        className={styles.btn}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        <span className={styles.question}>{item.q}</span>
        <span className={`${styles.icon} ${open ? styles.iconOpen : ''}`} aria-hidden>+</span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            style={{ overflow: 'hidden' }}
          >
            <p className={styles.answer}>{item.a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
