import Link from 'next/link';
import Logo from './Logo';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.brand}>
          <Link href="/" className={styles.logo} aria-label="Papiers Faciles — Accueil">
            <Logo variant="compact" tone="dark" animated={false} />
          </Link>
          <p className={styles.tagline}>
            Comprenez vos documents administratifs en 30 secondes. Ne vous cassez plus la tête.
          </p>
          <p className={styles.madeIn}>© 2026 Papiers Faciles — Fait en France 🇫🇷</p>
        </div>

        <div className={styles.columns}>
          <div className={styles.col}>
            <h4 className={styles.colTitle}>Produit</h4>
            <Link href="/comment-ca-marche">Comment ça marche</Link>
            <Link href="/tarifs">Tarifs</Link>
            <Link href="/faq">FAQ</Link>
          </div>

          <div className={styles.col}>
            <h4 className={styles.colTitle}>Guides</h4>
            <Link href="/guide/mise-en-demeure-que-faire">Mise en demeure</Link>
            <Link href="/guide/comprendre-avis-imposition">Avis d'imposition</Link>
            <Link href="/guide/remplir-declaration-caf">Déclaration CAF</Link>
            <Link href="/guide/augmentation-loyer">Augmentation de loyer</Link>
          </div>

          <div className={styles.col}>
            <h4 className={styles.colTitle}>Entreprise</h4>
            <Link href="/contact">Contact</Link>
            <Link href="/mentions-legales">Mentions légales</Link>
            <Link href="/cgu">CGU</Link>
          </div>
        </div>
      </div>

      <div className={`container ${styles.legal}`}>
        <p>
          Vos documents ne sont jamais stockés · Ce service ne remplace pas un conseil juridique.
        </p>
      </div>
    </footer>
  );
}
