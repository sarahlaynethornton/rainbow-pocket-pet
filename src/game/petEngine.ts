import {
  ACTION_EFFECTS,
  DECAY_PER_HOUR,
  DEFAULT_NAME,
  EGG_CARE_HATCH_BOOST_MS,
  HEALTH,
  MAX_EGG_HATCH_BOOST_MS,
  MAX_OFFLINE_MS,
  STAGE_HOURS,
} from "./constants";
import type { CareAction, GrowthStage, Mood, PetState } from "./types";

function clamp(value: number, min = 0, max = 100): number {
  return Math.min(max, Math.max(min, value));
}

export function createNewPet(name: string = DEFAULT_NAME): PetState {
  const now = new Date().toISOString();
  return {
    name: name.trim() || DEFAULT_NAME,
    growthStage: "egg",
    hunger: 20,
    happiness: 75,
    health: 100,
    cleanliness: 80,
    energy: 85,
    isSleeping: false,
    hatchedAt: now,
    createdAt: now,
    lastUpdatedAt: now,
    isDead: false,
  };
}

function getEffectiveAgeMs(state: PetState, now: Date = new Date()): number {
  const elapsed = now.getTime() - new Date(state.createdAt).getTime();
  return elapsed + (state.eggHatchBoostMs ?? 0);
}

export function getAgeHours(state: PetState, now: Date = new Date()): number {
  return getEffectiveAgeMs(state, now) / (1000 * 60 * 60);
}

/** Care buttons are allowed whenever the pet is alive (any growth stage). */
export function canUseCare(
  state: PetState,
  action: CareAction,
): { ok: boolean; reason?: string } {
  if (state.isDead) {
    return { ok: false, reason: "Start a new unicorn" };
  }
  if (state.isSleeping && action !== "sleep" && action !== "wake") {
    return { ok: false, reason: "Wake your unicorn first" };
  }
  return { ok: true };
}

function applyEggHatchBoost(
  state: PetState,
  action: CareAction,
): PetState {
  if (resolveGrowthStage(state) !== "egg") return state;
  const boost =
    action === "feed" ||
    action === "play" ||
    action === "clean" ||
    action === "sleep"
      ? EGG_CARE_HATCH_BOOST_MS[action]
      : 0;
  if (boost <= 0) return state;

  const current = state.eggHatchBoostMs ?? 0;
  const nextBoost = Math.min(current + boost, MAX_EGG_HATCH_BOOST_MS);
  return { ...state, eggHatchBoostMs: nextBoost };
}

export function resolveGrowthStage(
  state: PetState,
  now: Date = new Date(),
): GrowthStage {
  const age = getAgeHours(state, now);
  if (age < STAGE_HOURS.hatch) return "egg";
  if (age < STAGE_HOURS.baby) return "baby";
  if (age < STAGE_HOURS.teen) return "teen";
  return "adult";
}

export function getMood(state: PetState): Mood {
  if (state.isDead || state.health <= 0) return "dead";
  if (state.isSleeping) return "sleeping";
  if (state.health < 25) return "sick";
  if (state.happiness >= 70) return "happy";
  if (state.happiness < 30) return "sad";
  return "neutral";
}

export function getStatusMessage(state: PetState): string {
  const name = state.name;
  const mood = getMood(state);

  if (mood === "dead") {
    return `${name} has crossed the rainbow bridge…`;
  }
  if (state.growthStage === "egg") {
    return `${name}'s egg is wobbling! Star treats & play help them hatch sooner.`;
  }
  if (state.isSleeping) {
    return `${name} is dreaming of star treats ✨`;
  }
  if (state.hunger >= 75) {
    return `${name} is very hungry! Feed a star treat.`;
  }
  if (state.cleanliness < 30) {
    return `${name} needs a sparkle bath!`;
  }
  if (state.energy < 25) {
    return `${name} is exhausted. Time for a nap.`;
  }
  if (mood === "sick") {
    return `${name} feels under the weather. Care for your unicorn!`;
  }
  if (mood === "happy") {
    return `${name} is prancing with joy!`;
  }
  if (mood === "sad") {
    return `${name} could use some playtime.`;
  }
  return `${name} is doing okay.`;
}

function applyHealthLogic(state: PetState, elapsedHours: number): number {
  let health = state.health;
  const neglected =
    state.hunger >= HEALTH.damageHungerThreshold ||
    state.happiness <= HEALTH.damageHappinessThreshold;

  if (neglected) {
    health -= HEALTH.damagePerHourWhenBad * elapsedHours;
  } else if (health < 100) {
    health += HEALTH.recoverPerHour * elapsedHours;
  }

  return clamp(health);
}

function applyDecay(state: PetState, elapsedMs: number): PetState {
  const elapsedHours = elapsedMs / (1000 * 60 * 60);
  if (elapsedHours <= 0 || state.isDead) return state;

  let next: PetState = { ...state };

  next.hunger = clamp(
    next.hunger + DECAY_PER_HOUR.hunger * elapsedHours,
  );
  next.happiness = clamp(
    next.happiness - DECAY_PER_HOUR.happiness * elapsedHours,
  );
  next.cleanliness = clamp(
    next.cleanliness - DECAY_PER_HOUR.cleanliness * elapsedHours,
  );

  if (next.isSleeping) {
    next.energy = clamp(
      next.energy - DECAY_PER_HOUR.energySleep * elapsedHours,
    );
    next.hunger = clamp(next.hunger + DECAY_PER_HOUR.hunger * elapsedHours * 0.3);
  } else {
    next.energy = clamp(
      next.energy - DECAY_PER_HOUR.energyAwake * elapsedHours,
    );
  }

  next.health = applyHealthLogic(next, elapsedHours);
  next.growthStage = resolveGrowthStage(next);

  if (next.growthStage !== "egg" && next.hatchedAt === next.createdAt) {
    const hatchMs = STAGE_HOURS.hatch * 60 * 60 * 1000;
    next.hatchedAt = new Date(
      new Date(next.createdAt).getTime() + hatchMs,
    ).toISOString();
  }

  if (next.health <= 0) {
    next.health = 0;
    next.isDead = true;
  }

  return next;
}

export function applyElapsedTime(
  state: PetState,
  now: Date = new Date(),
): PetState {
  if (state.isDead) return state;

  const last = new Date(state.lastUpdatedAt).getTime();
  let elapsedMs = now.getTime() - last;
  if (elapsedMs <= 0) return state;

  elapsedMs = Math.min(elapsedMs, MAX_OFFLINE_MS);
  const next = applyDecay(state, elapsedMs);
  next.lastUpdatedAt = now.toISOString();
  next.growthStage = resolveGrowthStage(next, now);
  return next;
}

export function tick(state: PetState): PetState {
  return applyElapsedTime(state, new Date());
}

export function applyAction(state: PetState, action: CareAction): PetState {
  if (state.isDead) return state;

  const now = new Date().toISOString();
  let next = applyElapsedTime({ ...state, lastUpdatedAt: now }, new Date());

  if (action === "wake") {
    if (!next.isSleeping) return next;
    next.isSleeping = false;
    next.lastUpdatedAt = now;
    return next;
  }

  if (next.isSleeping && action !== "sleep") {
    return next;
  }

  if (action === "sleep") {
    next.isSleeping = true;
    const fx = ACTION_EFFECTS.sleep;
    next.energy = clamp(next.energy + fx.energy);
    next.hunger = clamp(next.hunger + (fx.hunger ?? 0));
    next.lastUpdatedAt = now;
    next = applyEggHatchBoost(next, "sleep");
    next.growthStage = resolveGrowthStage(next);
    return next;
  }

  if (action === "feed") {
    const fx = ACTION_EFFECTS.feed;
    next.hunger = clamp(next.hunger + fx.hunger);
    next.happiness = clamp(next.happiness + fx.happiness);
    next.energy = clamp(next.energy + fx.energy);
  } else if (action === "play") {
    const fx = ACTION_EFFECTS.play;
    next.happiness = clamp(next.happiness + fx.happiness);
    next.energy = clamp(next.energy + fx.energy);
    next.hunger = clamp(next.hunger + fx.hunger);
  } else if (action === "clean") {
    const fx = ACTION_EFFECTS.clean;
    next.cleanliness = clamp(next.cleanliness + fx.cleanliness);
    next.happiness = clamp(next.happiness + fx.happiness);
  }

  next.isSleeping = false;
  next.lastUpdatedAt = now;
  next = applyEggHatchBoost(next, action);
  next.growthStage = resolveGrowthStage(next);
  next.health = applyHealthLogic(next, 0.05);
  if (next.health <= 0) {
    next.isDead = true;
  }
  return next;
}
