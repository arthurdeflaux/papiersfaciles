'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import EmailForm from '@/components/EmailForm';
import styles from './GuideArticle.module.css';

export default function GuideArticle({
  title,
  lede,
  readingTime,
  lastUpdated,
  documentType,
  sections = [],
}) {
  const [activeId, setActiveId] = useState(sections[0]?.id);

  useEffect(() => {
    const ids = sections.map((s) => s.id);
    const handler = () => {
      let current = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top;
        if (top < 120) current = id;
      }
      setActiveId(current);
    };
    window.addEventListener('scroll', handler, { passive: true });
    handler();
    return () => window.removeEventListener('scroll', handler);
  }, [sections]);

  return (
    <article className={styles.article}>
      <div className={styles.heroBlob} aria-hidden />
      <div className="container">
        <motion.nav
          className={styles.breadcrumb}
          aria-label="Fil d'Ariane"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Link href="/">Accueil</Link>
          <span aria-hidden>›</span>
          <Link href="/#guides">Guide</Link>
          <span aria-hidden>›</span>
          <span className={styles.breadcrumbCurrent}>{title}</span>
        </motion.nav>

        <motion.div
          className={styles.head}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className={styles.meta}>
            {readingTime && <span>⏱️ {readingTime} min de lecture</span>}
            {lastUpdated && <span>Mis à jour le {lastUpdated}</span>}
          </div>
          <h1 className={styles.title}>{title}</h1>
          {lede && <p className={styles.lede}>{lede}</p>}
        </motion.div>

        <div className={styles.layout}>
          <aside className={styles.toc} aria-label="Table des matières">
            <p className={styles.tocTitle}>Dans ce guide</p>
            <ol>
              {sections.map((s) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    className={activeId === s.id ? styles.tocActive : ''}
                  >
                    {s.title}
                  </a>
                </li>
              ))}
            </ol>
          </aside>

          <div className={styles.body}>
            {sections.map((section, i) => (
              <motion.section
                key={section.id}
                id={section.id}
                className={styles.section}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              >
                <h2>{section.title}</h2>
                {section.content}
              </motion.section>
            ))}

            <motion.div
              className={styles.inlineCta}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6 }}
            >
              <div className={styles.inlineCtaBadge}>⚡ 30 secondes chrono</div>
              <h3>
                {documentType
                  ? `Vous avez reçu ${documentType} ?`
                  : 'Vous avez reçu ce type de document ?'}
              </h3>
              <p>
                Prenez-le en photo et obtenez une analyse personnalisée en 30 secondes.
                Ne vous cassez plus la tête.
              </p>
              <div className={styles.inlineCtaForm}>
                <EmailForm
                  source={`guide_${title.toLowerCase().replace(/\s+/g, '_').slice(0, 40)}`}
                  buttonLabel="Essayer gratuitement"
                  note="7 jours gratuits · Sans carte bancaire · Résiliable en 1 clic"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </article>
  );
}
