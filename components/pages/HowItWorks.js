'use client';

import { motion } from 'motion/react';
import { useEffect, useRef } from 'react';
import Link from 'next/link';
import EmailForm from '@/components/EmailForm';
import Reveal from '@/components/Reveal';
import styles from './HowItWorks.module.css';

const STEPS = [
  {
    num: '01',
    icon: '📸',
    title: 'Prenez votre document en photo',
    text:
      'Courrier, formulaire, facture, contrat... Vous n\'avez qu\'une chose à faire : sortir votre téléphone. Ou uploadez un PDF / screenshot.',
    tag: 'Aussi simple que prendre une photo.',
  },
  {
    num: '02',
    icon: '⚡',
    title: 'Notre IA l\'analyse en 30 secondes',
    text:
      'Pendant que vous reposez votre téléphone, c\'est déjà fini. Résumé, actions, urgence, documents à fournir — tout arrive d\'un coup.',
    tag: '30 secondes chrono.',
  },
  {
    num: '03',
    icon: '✅',
    title: 'Vous savez exactement quoi faire',
    text:
      'Guide étape par étape, modèles de réponse prêts à copier. Ne vous cassez plus la tête, suivez le guide.',
    tag: 'Le reste, on gère.',
  },
];

const DOCS = [
  'Avis d\'imposition',
  'Mises en demeure',
  'Baux de location',
  'Courriers CAF',
  'Courriers URSSAF',
  'Factures',
  'Contrats d\'assurance',
  'Relevés de charges',
  'Formulaires MDPH',
  'Bulletins de paie',
  'Recommandés',
  'Mutuelles et remboursements',
];

export default function HowItWorks() {
  return (
    <>
      <section className={styles.hero}>
        <div className={styles.bgBlob} aria-hidden />
        <div className="container">
          <Reveal>
            <div className="eyebrow"><span>🗺️</span><span>Le guide complet</span></div>
          </Reveal>
          <Reveal delay={0.1}>
            <h1 className={styles.title}>
              Comment ça marche — 3 étapes, 30 secondes, zéro prise de tête.
            </h1>
          </Reveal>
          <Reveal delay={0.2}>
            <p className={styles.lede}>
              Pas de formulaire à remplir. Pas de compte à créer avant d'essayer. Vous prenez une
              photo, vous attendez 30 secondes, c'est fini.
            </p>
          </Reveal>
        </div>
      </section>

      <StepsSection />

      <section className={styles.docs}>
        <div className="container">
          <Reveal>
            <div className="eyebrow"><span>📄</span><span>Tous types de documents</span></div>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className={styles.docsTitle}>Quels documents peut-on analyser ?</h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className={styles.docsLede}>
              Si c'est un papier que vous avez du mal à comprendre, on peut l'analyser. Voici une
              liste non exhaustive de ce qui revient le plus souvent.
            </p>
          </Reveal>
          <div className={styles.docsGrid}>
            {DOCS.map((doc, i) => (
              <motion.span
                key={doc}
                className={styles.docTag}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.4,
                  delay: i * 0.03,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                {doc}
              </motion.span>
            ))}
          </div>
        </div>
      </section>

      <section className={`${styles.stat} section section-dark`}>
        <div className={styles.statBlob} aria-hidden />
        <div className="container">
          <Reveal>
            <p className={styles.statText}>
              Ce courrier qui traîne sur votre table depuis 3 semaines ?
              <br />
              <span className={styles.statHighlight}>Réglez-le en 30 secondes.</span>
            </p>
          </Reveal>
        </div>
      </section>

      <section className={styles.cta}>
        <div className="container">
          <div className={styles.ctaInner}>
            <Reveal>
              <h2 className={styles.ctaTitle}>Prêt à essayer ?</h2>
              <p className={styles.ctaSub}>7 jours gratuits. Sans carte bancaire.</p>
            </Reveal>
            <Reveal delay={0.15}>
              <div className={styles.ctaForm}>
                <EmailForm source="how_it_works" />
              </div>
            </Reveal>
            <Reveal delay={0.25}>
              <Link href="/tarifs" className="btn btn-ghost">
                Voir les tarifs →
              </Link>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}

function StepsSection() {
  const sectionRef = useRef(null);
  const barRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    let ctx;
    let cleanup = () => {};
    (async () => {
      const gsapMod = await import('gsap');
      const stMod = await import('gsap/ScrollTrigger');
      const gsap = gsapMod.gsap || gsapMod.default;
      const ScrollTrigger = stMod.ScrollTrigger || stMod.default;
      gsap.registerPlugin(ScrollTrigger);

      ctx = gsap.context(() => {
        if (!barRef.current) return;
        gsap.fromTo(
          barRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            transformOrigin: 'top',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 65%',
              end: 'bottom 70%',
              scrub: 0.6,
            },
          },
        );

        cardsRef.current.forEach((card, i) => {
          if (!card) return;
          gsap.fromTo(
            card.querySelector(`.${styles.stepDot}`),
            { backgroundColor: '#e5e7eb', scale: 0.85 },
            {
              backgroundColor: '#3b63f7',
              scale: 1,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: card,
                start: 'top 70%',
                toggleActions: 'play none none reverse',
              },
            },
          );
        });
      }, sectionRef);

      cleanup = () => ctx && ctx.revert();
    })();
    return () => cleanup();
  }, []);

  return (
    <section ref={sectionRef} className={`${styles.steps} section`}>
      <div className="container">
        <div className={styles.stepsWrap}>
          <div className={styles.track} aria-hidden>
            <div ref={barRef} className={styles.trackFill} />
          </div>

          {STEPS.map((step, i) => (
            <motion.div
              key={step.num}
              ref={(el) => (cardsRef.current[i] = el)}
              className={styles.step}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className={styles.stepDot} aria-hidden>
                <span>{step.icon}</span>
              </div>
              <div className={styles.stepContent}>
                <span className={styles.stepNum}>Étape {step.num}</span>
                <h3 className={styles.stepTitle}>{step.title}</h3>
                <p className={styles.stepText}>{step.text}</p>
                <span className={styles.stepTag}>⚡ {step.tag}</span>

                {i === 1 && <ProgressBar />}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProgressBar() {
  const ref = useRef(null);
  useEffect(() => {
    let ctx;
    let cleanup = () => {};
    (async () => {
      const gsapMod = await import('gsap');
      const stMod = await import('gsap/ScrollTrigger');
      const gsap = gsapMod.gsap || gsapMod.default;
      const ScrollTrigger = stMod.ScrollTrigger || stMod.default;
      gsap.registerPlugin(ScrollTrigger);
      ctx = gsap.context(() => {
        gsap.fromTo(
          ref.current.querySelector(`.${styles.progressFill}`),
          { width: '0%' },
          {
            width: '100%',
            duration: 1.8,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: ref.current,
              start: 'top 80%',
              toggleActions: 'play none none reverse',
            },
          },
        );
      }, ref);
      cleanup = () => ctx && ctx.revert();
    })();
    return () => cleanup();
  }, []);

  return (
    <div ref={ref} className={styles.progress}>
      <div className={styles.progressLabel}>
        <span>Notre IA analyse votre document</span>
        <span className={styles.progressStatus}>Terminé !</span>
      </div>
      <div className={styles.progressTrack}>
        <div className={styles.progressFill} />
      </div>
    </div>
  );
}
