import styles from "./SparkleOverlay.module.css";

type Props = {
  active: boolean;
};

const SPARKLES = Array.from({ length: 12 }, (_, i) => ({
  id: i,
  left: `${8 + (i * 7) % 84}%`,
  top: `${10 + (i * 11) % 70}%`,
  delay: `${(i * 0.35) % 2}s`,
  size: i % 3 === 0 ? 10 : 6,
}));

export function SparkleOverlay({ active }: Props) {
  if (!active) return null;

  return (
    <div className={styles.overlay} aria-hidden>
      {SPARKLES.map((s) => (
        <span
          key={s.id}
          className={styles.sparkle}
          style={{
            left: s.left,
            top: s.top,
            animationDelay: s.delay,
            width: s.size,
            height: s.size,
          }}
        />
      ))}
    </div>
  );
}
