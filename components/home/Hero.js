'use client';

import { motion } from 'motion/react';
import { useEffect, useState } from 'react';
import Logo from '@/components/Logo';
import styles from './Hero.module.css';

const TITLE_LINES = [
  'Ne vous cassez plus',
  'la tête avec',
  'vos papiers.',
];

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.bgBlobs} aria-hidden>
        <motion.div
          className={styles.blob1}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 0.7, scale: 1 }}
          transition={{ duration: 1.4, ease: 'easeOut' }}
        />
        <motion.div
          className={styles.blob2}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 0.5, scale: 1 }}
          transition={{ duration: 1.6, delay: 0.2, ease: 'easeOut' }}
        />
      </div>

      <div className={`container ${styles.inner}`}>
        <div className={styles.copy}>
          <motion.div
            className={styles.brandLogo}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <Logo variant="full" />
          </motion.div>

          <h1 className={styles.title} aria-label={TITLE_LINES.join(' ')}>
            {TITLE_LINES.map((line, i) => (
              <span key={i} className={styles.titleLineWrap}>
                <motion.span
                  className={styles.titleLine}
                  initial={{ y: '105%' }}
                  animate={{ y: 0 }}
                  transition={{
                    duration: 0.9,
                    delay: 0.15 + i * 0.12,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            className={styles.subtitle}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.65, ease: 'easeOut' }}
          >
            Prenez votre courrier en photo. En 30 secondes, on vous dit ce qu'il veut dire, ce que
            vous devez faire, et on vous donne les réponses prêtes à envoyer. Terminé.
          </motion.p>

          <motion.div
            className={styles.ctas}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8, ease: 'easeOut' }}
          >
            <a href="#inscription" className="btn btn-primary">
              Essayer gratuitement 7 jours
            </a>
            <a href="/comment-ca-marche" className="btn btn-ghost">
              Voir comment ça marche →
            </a>
          </motion.div>

          <motion.div
            className={styles.trust}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1.1 }}
          >
            <span>✓ Sans engagement</span>
            <span>✓ Résiliable en 1 clic</span>
            <span>✓ Documents jamais stockés</span>
          </motion.div>
        </div>

        <motion.div
          className={styles.visual}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <UploadZone />
          <DemoResult />
        </motion.div>
      </div>
    </section>
  );
}

function UploadZone() {
  return (
    <motion.div
      className={styles.upload}
      whileHover={{ scale: 1.005 }}
      transition={{ duration: 0.2 }}
    >
      <div className={styles.uploadIcon} aria-hidden>
        <motion.div
          animate={{ y: [0, -4, 0] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
        >
          📄
        </motion.div>
      </div>
      <p className={styles.uploadTitle}>Déposez votre document ici</p>
      <p className={styles.uploadSub}>Photo · Screenshot · PDF — aussi simple que prendre une photo.</p>
      <div className={styles.uploadTags}>
        <span>JPG</span>
        <span>PNG</span>
        <span>PDF</span>
        <span>HEIC</span>
      </div>
      <p className={styles.uploadNote}>Le reste, on gère.</p>
    </motion.div>
  );
}

function DemoResult() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 1200);
    return () => clearTimeout(t);
  }, []);

  return (
    <motion.div
      className={styles.result}
      initial={{ opacity: 0, y: 20 }}
      animate={mounted ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      aria-label="Exemple d'analyse de document"
    >
      <motion.div
        className={styles.demoBanner}
        initial={{ opacity: 0, y: -6 }}
        animate={mounted ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.1, duration: 0.5, ease: 'easeOut' }}
      >
        ⚡ Exemple de résultat — en vrai, c'est aussi simple que ça
      </motion.div>

      <div className={styles.resultHeader}>
        <motion.span
          className={styles.badgeImportant}
          initial={{ scale: 0.5, opacity: 0 }}
          animate={mounted ? { scale: 1, opacity: 1 } : {}}
          transition={{ delay: 0.2, type: 'spring', stiffness: 400, damping: 18 }}
        >
          <motion.span
            className={styles.pulse}
            animate={{ scale: [1, 1.4, 1], opacity: [0.6, 0, 0.6] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          🟠 Important
        </motion.span>
        <Typewriter text="Déclaration trimestrielle CAF" start={mounted} delay={600} className={styles.resultType} />
      </div>

      <StreamText
        lines={[
          'La CAF vous demande de déclarer vos revenus des 3 derniers mois.',
          'C\'est rapide : vous avez juste besoin de vos bulletins de paie.',
          'Vous avez jusqu\'au 25 mai pour le faire.',
        ]}
        start={mounted}
        startDelay={1500}
        className={styles.resultSummary}
      />

      <div className={styles.actions}>
        {ACTIONS.map((action, i) => (
          <motion.div
            key={action.label}
            className={styles.action}
            initial={{ opacity: 0, x: -20 }}
            animate={mounted ? { opacity: 1, x: 0 } : {}}
            transition={{
              delay: 3.0 + i * 0.2,
              duration: 0.45,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            <span className={styles.actionNum}>{i + 1}</span>
            <div>
              <p className={styles.actionLabel}>{action.label}</p>
              <div className={styles.tags}>
                {action.tags.map((tag) => (
                  <motion.span
                    key={tag}
                    className={styles.tag}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={mounted ? { scale: 1, opacity: 1 } : {}}
                    transition={{
                      delay: 3.2 + i * 0.2,
                      type: 'spring',
                      stiffness: 500,
                      damping: 20,
                    }}
                  >
                    {tag}
                  </motion.span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

const ACTIONS = [
  {
    label: 'Retrouver vos 3 derniers bulletins de paie',
    tags: ['📋 On vous dit où chercher'],
  },
  {
    label: 'Remplir le formulaire en ligne',
    tags: ['✅ Cases à cocher expliquées'],
  },
  {
    label: 'Valider et c\'est fini !',
    tags: ['⚡ 2 minutes chrono'],
  },
];

function Typewriter({ text, start, delay = 0, className }) {
  const [out, setOut] = useState('');
  useEffect(() => {
    if (!start) return;
    let i = 0;
    let cancelled = false;
    const startTimer = setTimeout(() => {
      const type = () => {
        if (cancelled) return;
        setOut(text.slice(0, i + 1));
        i += 1;
        if (i < text.length) setTimeout(type, 42);
      };
      type();
    }, delay);
    return () => {
      cancelled = true;
      clearTimeout(startTimer);
    };
  }, [start, text, delay]);
  return (
    <span className={className}>
      {out}
      {start && out.length < text.length && <span className={styles.caret}>|</span>}
    </span>
  );
}

function StreamText({ lines, start, startDelay = 0, className }) {
  return (
    <p className={className}>
      {lines.map((line, i) => (
        <motion.span
          key={i}
          style={{ display: 'block' }}
          initial={{ opacity: 0, y: 6 }}
          animate={start ? { opacity: 1, y: 0 } : {}}
          transition={{
            delay: (startDelay + i * 380) / 1000,
            duration: 0.5,
            ease: 'easeOut',
          }}
        >
          {line}
        </motion.span>
      ))}
    </p>
  );
}
