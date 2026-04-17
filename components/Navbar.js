'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { usePathname } from 'next/navigation';
import styles from './Navbar.module.css';

const LINKS = [
  { href: '/comment-ca-marche', label: 'Comment ça marche' },
  { href: '/tarifs', label: 'Tarifs' },
  { href: '/faq', label: 'FAQ' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  const scrollToSignup = (e) => {
    if (pathname === '/') {
      e.preventDefault();
      document.getElementById('inscription')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
      <div className={styles.inner}>
        <Link href="/" className={styles.logo} aria-label="Papiers Faciles — Accueil">
          <span className={styles.logoIcon} aria-hidden>📄</span>
          <span className={styles.logoText}>Papiers Faciles</span>
        </Link>

        <nav className={styles.nav} aria-label="Navigation principale">
          {LINKS.map((link) => (
            <Link key={link.href} href={link.href} className={styles.link}>
              <span>{link.label}</span>
            </Link>
          ))}
        </nav>

        <div className={styles.ctaWrap}>
          <Link
            href="/#inscription"
            className="btn btn-primary"
            onClick={scrollToSignup}
          >
            Essayer gratuitement
          </Link>
        </div>

        <button
          type="button"
          className={styles.burger}
          aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span className={`${styles.burgerBar} ${open ? styles.burgerBarOpen1 : ''}`} />
          <span className={`${styles.burgerBar} ${open ? styles.burgerBarOpen2 : ''}`} />
          <span className={`${styles.burgerBar} ${open ? styles.burgerBarOpen3 : ''}`} />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            className={styles.mobilePanel}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          >
            <nav className={styles.mobileNav} aria-label="Navigation mobile">
              {LINKS.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 + i * 0.05 }}
                >
                  <Link href={link.href} className={styles.mobileLink}>
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                style={{ marginTop: 16 }}
              >
                <Link
                  href="/#inscription"
                  className="btn btn-primary"
                  style={{ width: '100%' }}
                  onClick={scrollToSignup}
                >
                  Essayer gratuitement
                </Link>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
