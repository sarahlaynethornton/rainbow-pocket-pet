export type GrowthStage = "egg" | "baby" | "teen" | "adult";

export type Mood = "happy" | "neutral" | "sad" | "sleeping" | "sick" | "dead";

export type CareAction = "feed" | "play" | "clean" | "sleep" | "wake";

export type PetState = {
  name: string;
  growthStage: GrowthStage;
  hunger: number;
  happiness: number;
  health: number;
  cleanliness: number;
  energy: number;
  isSleeping: boolean;
  hatchedAt: string;
  createdAt: string;
  lastUpdatedAt: string;
  isDead: boolean;
  /** Speeds egg hatch when using care actions (ms added to effective age). */
  eggHatchBoostMs?: number;
};
