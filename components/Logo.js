import styles from './Logo.module.css';

const PAPER_ICON = (
  <g className={styles.paperGroup}>
    <rect
      className={styles.paperBg}
      x="210"
      y="45"
      width="68"
      height="88"
      rx="6"
      strokeWidth="0.5"
    />
    <path className={styles.paperFold} d="M256 45 L278 45 L278 67 Z" />
    <line
      className={styles.paperLine}
      x1="224"
      y1="70"
      x2="264"
      y2="70"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    <line
      className={styles.paperLine}
      x1="224"
      y1="82"
      x2="258"
      y2="82"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    <line
      className={styles.paperLine}
      x1="224"
      y1="94"
      x2="250"
      y2="94"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    <line
      className={styles.paperLine}
      x1="224"
      y1="106"
      x2="262"
      y2="106"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    <path
      className={styles.checkMark}
      d="M237 115 L244 122 L260 106"
      fill="none"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </g>
);

export default function Logo({
  variant = 'compact',
  tone = 'light',
  animated = true,
  className = '',
  style,
}) {
  const rootClass = [
    styles.logo,
    tone === 'dark' ? styles.toneDark : styles.toneLight,
    animated ? styles.animated : '',
    variant === 'full' ? styles.full : styles.compact,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  if (variant === 'full') {
    return (
      <svg
        viewBox="200 30 310 145"
        className={rootClass}
        style={style}
        role="img"
        aria-label="Papiers Faciles — Comprenez vos papiers en 30 secondes"
      >
        {PAPER_ICON}
        <text
          className={`${styles.textPapiers} ${styles.textMain}`}
          x="294"
          y="92"
          fontFamily="var(--font-serif-google), 'DM Serif Display', Georgia, serif"
          fontSize="36"
          fontWeight="400"
        >
          Papiers
        </text>
        <text
          className={`${styles.textFaciles} ${styles.textAccent}`}
          x="294"
          y="126"
          fontFamily="var(--font-serif-google), 'DM Serif Display', Georgia, serif"
          fontSize="36"
          fontWeight="400"
          fontStyle="italic"
        >
          Faciles
        </text>
        <circle className={styles.dot} cx="290" cy="152" r="3.5" />
        <text
          className={`${styles.tagline} ${styles.textTag}`}
          x="300"
          y="157"
          fontFamily="var(--font-sans-google), 'DM Sans', sans-serif"
          fontSize="13"
          fontWeight="500"
        >
          Comprenez vos papiers en 30 secondes
        </text>
      </svg>
    );
  }

  // Compact — icône + "Papiers Faciles", sans tagline
  return (
    <svg
      viewBox="205 38 250 104"
      className={rootClass}
      style={style}
      role="img"
      aria-label="Papiers Faciles"
    >
      {PAPER_ICON}
      <text
        className={`${styles.textPapiers} ${styles.textMain}`}
        x="294"
        y="92"
        fontFamily="var(--font-serif-google), 'DM Serif Display', Georgia, serif"
        fontSize="36"
        fontWeight="400"
      >
        Papiers
      </text>
      <text
        className={`${styles.textFaciles} ${styles.textAccent}`}
        x="294"
        y="126"
        fontFamily="var(--font-serif-google), 'DM Serif Display', Georgia, serif"
        fontSize="36"
        fontWeight="400"
        fontStyle="italic"
      >
        Faciles
      </text>
    </svg>
  );
}
