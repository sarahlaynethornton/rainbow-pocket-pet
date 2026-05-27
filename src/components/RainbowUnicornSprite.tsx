import type { GrowthStage, Mood } from "../game/types";
import styles from "./RainbowUnicornSprite.module.css";

type Props = {
  growthStage: GrowthStage;
  mood: Mood;
  animate?: "idle" | "play" | "none";
  hornTwinkle?: boolean;
};

export function RainbowUnicornSprite({
  growthStage,
  mood,
  animate = "idle",
  hornTwinkle = false,
}: Props) {
  if (growthStage === "egg") {
    return <EggSprite mood={mood} />;
  }

  const scale =
    growthStage === "baby" ? 0.78 : growthStage === "teen" ? 0.92 : 1;

  return (
    <svg
      className={`${styles.sprite} ${styles[animate]} ${styles[growthStage]} ${hornTwinkle ? styles.hornTwinkle : ""}`}
      viewBox="0 0 200 180"
      width="100%"
      height="100%"
      aria-label="Rainbow unicorn pet"
      style={{ transform: `scale(${scale})` }}
    >
      <defs>
        <linearGradient id="rainbowMane" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#ff3eb5" />
          <stop offset="20%" stopColor="#ff8c00" />
          <stop offset="40%" stopColor="#ffe600" />
          <stop offset="60%" stopColor="#7cff00" />
          <stop offset="80%" stopColor="#00b4ff" />
          <stop offset="100%" stopColor="#9b5cff" />
        </linearGradient>
        <linearGradient id="hornGrad" x1="0%" y1="100%" x2="0%" y2="0%">
          <stop offset="0%" stopColor="#ff3eb5" />
          <stop offset="50%" stopColor="#ffe600" />
          <stop offset="100%" stopColor="#fff8dc" />
        </linearGradient>
        <filter id="glow">
          <feGaussianBlur stdDeviation="2" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {mood === "sick" && (
        <rect
          x="20"
          y="30"
          width="160"
          height="130"
          fill="rgba(124,255,0,0.15)"
          rx="40"
        />
      )}

      {/* Tail */}
      <path
        className={styles.tail}
        d="M155 115 Q175 95 168 75 Q160 100 150 108 Z"
        fill="url(#rainbowMane)"
      />

      {/* Body */}
      <ellipse cx="100" cy="118" rx="52" ry="42" fill="#fff5fc" />
      <ellipse cx="100" cy="122" rx="48" ry="36" fill="#ffffff" />

      {/* Legs / hooves */}
      <rect x="68" y="145" width="14" height="22" rx="5" fill="#fff5fc" />
      <rect x="118" y="145" width="14" height="22" rx="5" fill="#fff5fc" />
      <ellipse cx="75" cy="168" rx="10" ry="6" fill="#ff3eb5" />
      <ellipse cx="125" cy="168" rx="10" ry="6" fill="#ff3eb5" />

      {/* Mane */}
      <path
        className={styles.mane}
        d="M58 75 Q45 55 55 40 Q70 50 72 68 Q62 85 58 75 Z"
        fill="url(#rainbowMane)"
      />
      <path
        className={styles.mane}
        d="M62 68 Q48 48 62 32 Q78 42 80 62 Q68 78 62 68 Z"
        fill="url(#rainbowMane)"
        opacity="0.85"
      />

      {/* Head */}
      <ellipse cx="88" cy="88" rx="38" ry="34" fill="#ffffff" />

      {/* Horn */}
      <path
        className={styles.horn}
        d="M88 52 L82 28 Q88 18 94 28 L88 52 Z"
        fill="url(#hornGrad)"
        filter="url(#glow)"
      />
      <polygon
        points="88,16 91,24 85,24"
        fill="#ffe600"
        className={styles.starTip}
      />

      {/* Ears */}
      <path d="M58 62 L52 42 L66 58 Z" fill="#fff0f8" />
      <path d="M108 58 L118 40 L104 56 Z" fill="#fff0f8" />

      <Eyes mood={mood} />

      {/* Cheeks */}
      {mood === "happy" && (
        <>
          <circle cx="72" cy="96" r="5" fill="#ff3eb5" opacity="0.35" />
          <circle cx="104" cy="96" r="5" fill="#ff3eb5" opacity="0.35" />
        </>
      )}

      {mood === "sleeping" && (
        <text x="130" y="55" fontSize="18" fill="#fff" fontWeight="700">
          zzz
        </text>
      )}

      {mood === "sick" && (
        <g transform="translate(128, 48)">
          <rect x="0" y="0" width="8" height="28" rx="3" fill="#ff3eb5" />
          <circle cx="4" cy="32" r="6" fill="#ff3eb5" />
        </g>
      )}
    </svg>
  );
}

function Eyes({ mood }: { mood: Mood }) {
  if (mood === "sleeping") {
    return (
      <g stroke="#4a3060" strokeWidth="3" fill="none" strokeLinecap="round">
        <path d="M72 88 Q78 92 84 88" />
        <path d="M96 88 Q102 92 108 88" />
      </g>
    );
  }

  if (mood === "sad") {
    return (
      <g fill="#4a3060">
        <ellipse cx="76" cy="90" rx="7" ry="9" />
        <ellipse cx="104" cy="90" rx="7" ry="9" />
        <path d="M70 102 Q90 96 110 102" stroke="#4a3060" strokeWidth="2" fill="none" />
      </g>
    );
  }

  const sparkle = mood === "happy";
  return (
    <g fill="#4a3060">
      <ellipse cx="76" cy="88" rx={sparkle ? 8 : 7} ry={sparkle ? 10 : 9} />
      <ellipse cx="104" cy="88" rx={sparkle ? 8 : 7} ry={sparkle ? 10 : 9} />
      <circle cx="79" cy="84" r="3" fill="#fff" />
      <circle cx="107" cy="84" r="3" fill="#fff" />
      {sparkle && (
        <>
          <text x="62" y="78" fontSize="10" fill="#ffe600">
            ✦
          </text>
          <text x="112" y="78" fontSize="10" fill="#ffe600">
            ✦
          </text>
        </>
      )}
    </g>
  );
}

function EggSprite({ mood }: { mood: Mood }) {
  return (
    <svg
      className={`${styles.sprite} ${styles.eggWobble}`}
      viewBox="0 0 200 180"
      width="100%"
      height="100%"
      aria-label="Rainbow unicorn egg"
    >
      <defs>
        <linearGradient id="eggStripe" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ff3eb5" />
          <stop offset="25%" stopColor="#ffe600" />
          <stop offset="50%" stopColor="#7cff00" />
          <stop offset="75%" stopColor="#00b4ff" />
          <stop offset="100%" stopColor="#9b5cff" />
        </linearGradient>
      </defs>
      <ellipse cx="100" cy="100" rx="42" ry="54" fill="url(#eggStripe)" />
      <ellipse cx="100" cy="100" rx="36" ry="48" fill="#fff8ff" opacity="0.35" />
      <path
        d="M88 88 Q100 70 112 88 Q100 95 88 88"
        fill="none"
        stroke="#fff"
        strokeWidth="2"
        opacity="0.5"
      />
      <text x="100" y="145" textAnchor="middle" fontSize="12" fill="#fff" fontFamily="Fredoka, sans-serif">
        {mood === "sleeping" ? "zzz…" : "hatching soon!"}
      </text>
    </svg>
  );
}
