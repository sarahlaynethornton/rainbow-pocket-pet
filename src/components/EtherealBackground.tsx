import styles from "./EtherealBackground.module.css";

const STARS = Array.from({ length: 48 }, (_, i) => ({
  id: i,
  left: `${(i * 19 + 7) % 98}%`,
  top: `${(i * 27 + 3) % 96}%`,
  delay: `${(i * 0.17) % 4}s`,
  size: i % 5 === 0 ? 6 : i % 3 === 0 ? 4 : 3,
  sparkle: i % 4 === 0,
}));

const BUTTERFLIES = [
  { id: 0, left: "8%", top: "18%", delay: "0s", scale: 0.9, hue: 0 },
  { id: 1, left: "82%", top: "12%", delay: "1.2s", scale: 1.1, hue: 40 },
  { id: 2, left: "72%", top: "68%", delay: "2.4s", scale: 0.75, hue: 80 },
  { id: 3, left: "14%", top: "78%", delay: "0.8s", scale: 1, hue: 120 },
  { id: 4, left: "48%", top: "8%", delay: "3s", scale: 0.65, hue: 200 },
  { id: 5, left: "38%", top: "88%", delay: "1.8s", scale: 0.85, hue: 280 },
];

export function EtherealBackground() {
  return (
    <div className={`ethereal-sky ${styles.sky}`} aria-hidden>
      <div className={styles.nebula} />
      <div className={styles.nebulaSecondary} />
      <div className={styles.aurora} />

      <svg className={styles.rainbowArc} viewBox="0 0 400 200" preserveAspectRatio="none">
        <defs>
          <linearGradient id="arcGrad1" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ff3eb5" stopOpacity="0.5" />
            <stop offset="25%" stopColor="#ffe600" stopOpacity="0.55" />
            <stop offset="50%" stopColor="#7cff00" stopOpacity="0.5" />
            <stop offset="75%" stopColor="#00b4ff" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#9b5cff" stopOpacity="0.5" />
          </linearGradient>
        </defs>
        <path
          d="M0 180 Q200 20 400 180"
          fill="none"
          stroke="url(#arcGrad1)"
          strokeWidth="28"
          strokeLinecap="round"
        />
      </svg>

      <svg className={styles.rainbowArc2} viewBox="0 0 300 150" preserveAspectRatio="none">
        <defs>
          <linearGradient id="arcGrad2" x1="100%" y1="0%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#9b5cff" stopOpacity="0.45" />
            <stop offset="33%" stopColor="#00ffd5" stopOpacity="0.5" />
            <stop offset="66%" stopColor="#ff3eb5" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#ffe600" stopOpacity="0.4" />
          </linearGradient>
        </defs>
        <path
          d="M0 120 Q150 10 300 120"
          fill="none"
          stroke="url(#arcGrad2)"
          strokeWidth="20"
          strokeLinecap="round"
        />
      </svg>

      <div className={styles.rainbowRing} />

      {STARS.map((s) => (
        <span
          key={s.id}
          className={`${styles.star} ${s.sparkle ? styles.starSparkle : ""}`}
          style={{
            left: s.left,
            top: s.top,
            animationDelay: s.delay,
            width: s.size,
            height: s.size,
          }}
        />
      ))}

      {BUTTERFLIES.map((b) => (
        <div
          key={b.id}
          className={styles.butterflyWrap}
          style={{
            left: b.left,
            top: b.top,
            animationDelay: b.delay,
            ["--bf-scale" as string]: b.scale,
            ["--bf-hue" as string]: `${b.hue}deg`,
          }}
        >
          <ButterflySvg id={b.id} />
        </div>
      ))}
    </div>
  );
}

function ButterflySvg({ id }: { id: number }) {
  const wingL = `wingL-${id}`;
  const wingR = `wingR-${id}`;

  return (
    <svg className={styles.butterfly} viewBox="0 0 64 48" width="48" height="36">
      <defs>
        <linearGradient id={wingL} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ff3eb5" />
          <stop offset="50%" stopColor="#ffe600" />
          <stop offset="100%" stopColor="#00b4ff" />
        </linearGradient>
        <linearGradient id={wingR} x1="100%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#9b5cff" />
          <stop offset="50%" stopColor="#00ffd5" />
          <stop offset="100%" stopColor="#7cff00" />
        </linearGradient>
      </defs>
      <ellipse cx="32" cy="28" rx="3" ry="14" fill="#2d1b4e" opacity="0.7" />
      <g className={styles.wingLeft}>
        <ellipse cx="22" cy="22" rx="16" ry="12" fill={`url(#${wingL})`} opacity="0.85" />
        <ellipse cx="18" cy="32" rx="10" ry="8" fill={`url(#${wingL})`} opacity="0.7" />
      </g>
      <g className={styles.wingRight}>
        <ellipse cx="42" cy="22" rx="16" ry="12" fill={`url(#${wingR})`} opacity="0.85" />
        <ellipse cx="46" cy="32" rx="10" ry="8" fill={`url(#${wingR})`} opacity="0.7" />
      </g>
      <circle cx="32" cy="12" r="4" fill="#2d1b4e" />
    </svg>
  );
}
