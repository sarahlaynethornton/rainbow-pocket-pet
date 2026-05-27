import styles from "./StatBar.module.css";

type Props = {
  label: string;
  emoji: string;
  value: number;
  invert?: boolean;
};

export function StatBar({ label, emoji, value, invert }: Props) {
  const display = invert ? 100 - value : value;

  return (
    <div className={styles.row}>
      <span className={styles.label}>
        {emoji} {label}
      </span>
      <div className={styles.track}>
        <div
          className={styles.fill}
          style={{ width: `${clamp(display)}%` }}
        />
      </div>
      <span className={styles.value}>{Math.round(display)}</span>
    </div>
  );
}

function clamp(n: number): number {
  return Math.min(100, Math.max(0, n));
}
