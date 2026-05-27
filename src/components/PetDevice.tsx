import { canUseCare, getMood, getStatusMessage } from "../game/petEngine";
import type { CareAction, PetState } from "../game/types";
import { playChime } from "../utils/sound";
import { CareButton } from "./CareButton";
import styles from "./PetDevice.module.css";
import { RainbowUnicornSprite } from "./RainbowUnicornSprite";
import { SparkleOverlay } from "./SparkleOverlay";
import { StatBar } from "./StatBar";

type Props = {
  pet: PetState;
  onAction: (action: CareAction) => void;
  soundEnabled: boolean;
  lastAction: CareAction | null;
};

const MOOD_EMOJI: Record<string, string> = {
  happy: "💖",
  neutral: "✨",
  sad: "💧",
  sleeping: "😴",
  sick: "🤒",
  dead: "🌈",
};

export function PetDevice({
  pet,
  onAction,
  soundEnabled,
  lastAction,
}: Props) {
  const mood = getMood(pet);
  const message = getStatusMessage(pet);
  const showSparkles = pet.happiness > 70 && mood !== "dead";
  const hornTwinkle = pet.happiness > 80 && !pet.isSleeping;
  const animate =
    lastAction === "play" ? "play" : pet.isSleeping ? "none" : "idle";

  const handle = (action: CareAction) => {
    playChime(soundEnabled);
    onAction(action);
  };

  const isEgg = pet.growthStage === "egg";
  const hatchHint = isEgg ? " (care helps hatch!)" : "";

  const feedGate = canUseCare(pet, "feed");
  const playGate = canUseCare(pet, "play");
  const cleanGate = canUseCare(pet, "clean");
  const sleepGate = canUseCare(pet, "sleep");
  const wakeGate = canUseCare(pet, "wake");

  return (
    <div className={styles.device}>
      <div className={styles.lcd}>
        <SparkleOverlay active={showSparkles} />
        <p className={styles.status}>{message}</p>
        <div className={styles.viewport}>
          <RainbowUnicornSprite
            growthStage={pet.growthStage}
            mood={mood}
            animate={animate}
            hornTwinkle={hornTwinkle}
          />
        </div>
        <span className={styles.moodBadge}>
          {MOOD_EMOJI[mood] ?? "✨"} {mood}
        </span>
      </div>

      <div className={styles.stats}>
        <StatBar label="Full" emoji="⭐" value={pet.hunger} invert />
        <StatBar label="Happy" emoji="💖" value={pet.happiness} />
        <StatBar label="Health" emoji="💗" value={pet.health} />
        <StatBar label="Clean" emoji="✨" value={pet.cleanliness} />
        <StatBar label="Energy" emoji="⚡" value={pet.energy} />
      </div>

      <div className={styles.actions}>
        <CareButton
          label="Star treat"
          icon="⭐"
          onClick={() => handle("feed")}
          disabled={!feedGate.ok}
          disabledReason={feedGate.reason}
        />
        <CareButton
          label="Play"
          icon="🎀"
          onClick={() => handle("play")}
          disabled={!playGate.ok}
          disabledReason={playGate.reason}
        />
        <CareButton
          label="Sparkle"
          icon="🫧"
          onClick={() => handle("clean")}
          disabled={!cleanGate.ok}
          disabledReason={cleanGate.reason}
        />
        {pet.isSleeping ? (
          <CareButton
            label="Wake"
            icon="☀️"
            onClick={() => handle("wake")}
            disabled={!wakeGate.ok}
            disabledReason={wakeGate.reason}
          />
        ) : (
          <CareButton
            label="Sleep"
            icon="🌙"
            onClick={() => handle("sleep")}
            disabled={!sleepGate.ok}
            disabledReason={sleepGate.reason}
          />
        )}
      </div>

      <p className={styles.stage}>
        Stage: <strong>{pet.growthStage}</strong>
        {hatchHint}
      </p>
    </div>
  );
}
