'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import styles from './EmailForm.module.css';

export default function EmailForm({
  source = 'landing_page',
  placeholder = 'votre@email.fr',
  buttonLabel = 'Essayer gratuitement',
  note,
  variant = 'light',
}) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle');
  const [message, setMessage] = useState('');

  const onSubmit = async (e) => {
    e.preventDefault();
    if (status === 'loading') return;
    setStatus('loading');
    setMessage('');
    try {
      const res = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, source }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setStatus('error');
        setMessage(data.error || 'Une erreur est survenue.');
        return;
      }
      setStatus('success');
      setMessage('C\'est noté — on vous tient au courant.');
      setEmail('');
    } catch {
      setStatus('error');
      setMessage('Impossible de vous inscrire pour le moment.');
    }
  };

  return (
    <div className={`${styles.wrap} ${variant === 'dark' ? styles.dark : ''}`}>
      <form onSubmit={onSubmit} className={styles.form} noValidate>
        <label className={styles.field}>
          <span className={styles.srOnly}>Votre email</span>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={placeholder}
            required
            autoComplete="email"
            disabled={status === 'loading' || status === 'success'}
            className={styles.input}
          />
        </label>
        <button
          type="submit"
          className={`btn btn-primary ${styles.submit}`}
          disabled={status === 'loading' || status === 'success'}
        >
          {status === 'loading' ? (
            <span className={styles.spinner} aria-label="Envoi" />
          ) : status === 'success' ? (
            '✓ Inscrit'
          ) : (
            buttonLabel
          )}
        </button>
      </form>

      <AnimatePresence mode="wait">
        {message && (
          <motion.p
            key={message}
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            className={`${styles.message} ${status === 'error' ? styles.error : styles.success}`}
            role={status === 'error' ? 'alert' : 'status'}
          >
            {message}
          </motion.p>
        )}
      </AnimatePresence>

      {note && !message && <p className={styles.note}>{note}</p>}
    </div>
  );
}
