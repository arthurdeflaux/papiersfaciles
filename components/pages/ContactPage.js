'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import Reveal from '@/components/Reveal';
import styles from './ContactPage.module.css';

export default function ContactPage() {
  const [status, setStatus] = useState('idle');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const onSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    const subject = encodeURIComponent(`Contact site — ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name}\n${email}`);
    window.location.href = `mailto:contact@papiersfaciles.com?subject=${subject}&body=${body}`;
    setStatus('sent');
  };

  return (
    <section className={styles.section}>
      <div className={styles.bgBlob} aria-hidden />
      <div className="container-narrow">
        <Reveal>
          <div className="eyebrow"><span>✉️</span><span>Contact</span></div>
        </Reveal>
        <Reveal delay={0.1}>
          <h1 className={styles.title}>On vous répond sous 24h.</h1>
        </Reveal>
        <Reveal delay={0.2}>
          <p className={styles.lede}>
            Une question, un bug, une suggestion ? Écrivez-nous directement à{' '}
            <a href="mailto:contact@papiersfaciles.com" className={styles.link}>
              contact@papiersfaciles.com
            </a>
            {' '}ou utilisez le formulaire ci-dessous.
          </p>
        </Reveal>

        <Reveal delay={0.3}>
          <form onSubmit={onSubmit} className={styles.form}>
            <label className={styles.field}>
              <span className={styles.label}>Nom</span>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className={styles.input}
                autoComplete="name"
              />
            </label>
            <label className={styles.field}>
              <span className={styles.label}>Email</span>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={styles.input}
                autoComplete="email"
              />
            </label>
            <label className={styles.field}>
              <span className={styles.label}>Votre message</span>
              <textarea
                required
                rows={6}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className={styles.textarea}
              />
            </label>
            <button type="submit" className="btn btn-primary">
              Envoyer le message
            </button>
            <AnimatePresence>
              {status === 'sent' && (
                <motion.p
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={styles.sent}
                  role="status"
                >
                  On ouvre votre client mail. Si rien ne se passe, écrivez à
                  contact@papiersfaciles.com directement.
                </motion.p>
              )}
            </AnimatePresence>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
