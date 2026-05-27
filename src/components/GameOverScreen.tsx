import styles from "./GameOverScreen.module.css";

type Props = {
  name: string;
  onRestart: () => void;
};

export function GameOverScreen({ name, onRestart }: Props) {
  return (
    <div className={styles.screen}>
      <div className={styles.card}>
        <h2 className={styles.title}>Rainbow Bridge</h2>
        <p className={styles.text}>
          {name} has crossed the rainbow bridge. Thank you for caring for your
          unicorn.
        </p>
        <svg
          className={styles.ghost}
          viewBox="0 0 120 100"
          width="120"
          height="100"
          aria-hidden
        >
          <ellipse cx="60" cy="70" rx="35" ry="28" fill="rgba(255,255,255,0.5)" />
          <ellipse cx="60" cy="55" rx="28" ry="24" fill="rgba(255,245,252,0.7)" />
          <path
            d="M60 30 L56 18 Q60 10 64 18 Z"
            fill="rgba(255,230,0,0.6)"
          />
        </svg>
        <button type="button" className={styles.btn} onClick={onRestart}>
          Start new unicorn
        </button>
      </div>
    </div>
  );
}
