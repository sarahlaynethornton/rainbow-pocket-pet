export const SAVE_KEY = "rainbow-pocket-pet/v1";

export const DEFAULT_NAME = "Stardust";

/** Max simulated offline time (8 hours). */
export const MAX_OFFLINE_MS = 8 * 60 * 60 * 1000;

export const TICK_INTERVAL_MS = 30_000;

/** Age thresholds in hours since createdAt. */
export const STAGE_HOURS = {
  hatch: 0.05,
  baby: 1,
  teen: 4,
  adult: 8,
} as const;

/** Extra “age” toward hatching when caring for the egg (all care types work). */
export const EGG_CARE_HATCH_BOOST_MS = {
  feed: 45_000,
  play: 60_000,
  clean: 45_000,
  sleep: 30_000,
} as const;

export const MAX_EGG_HATCH_BOOST_MS = STAGE_HOURS.hatch * 60 * 60 * 1000;

/** Per hour decay rates (applied proportionally to elapsed ms). */
export const DECAY_PER_HOUR = {
  hunger: 12,
  happiness: 8,
  cleanliness: 6,
  energyAwake: 10,
  energySleep: -15,
} as const;

export const ACTION_EFFECTS = {
  feed: { hunger: -28, happiness: 4, energy: -2 },
  play: { happiness: 22, energy: -15, hunger: 6 },
  clean: { cleanliness: 30, happiness: 6 },
  sleep: { energy: 40, hunger: 4 },
  wake: {},
} as const;

export const HEALTH = {
  recoverPerHour: 4,
  damageHungerThreshold: 75,
  damageHappinessThreshold: 25,
  damagePerHourWhenBad: 6,
} as const;
