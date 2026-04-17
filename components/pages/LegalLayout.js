import Reveal from '@/components/Reveal';
import styles from './LegalLayout.module.css';

export default function LegalLayout({ title, subtitle, lastUpdated, children }) {
  return (
    <section className={styles.section}>
      <div className="container-narrow">
        <Reveal>
          <h1 className={styles.title}>{title}</h1>
          {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
          {lastUpdated && (
            <p className={styles.date}>Dernière mise à jour : {lastUpdated}</p>
          )}
        </Reveal>
        <Reveal delay={0.1}>
          <div className={styles.content}>{children}</div>
        </Reveal>
      </div>
    </section>
  );
}
