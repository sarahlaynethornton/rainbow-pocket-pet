import { SAVE_KEY } from "./constants";
import { createNewPet } from "./petEngine";
import type { PetState } from "./types";

export function loadPet(): PetState | null {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as PetState;
    if (!parsed.name || typeof parsed.hunger !== "number") {
      return null;
    }
    return {
      ...createNewPet(),
      ...parsed,
      isDead: parsed.isDead ?? parsed.health <= 0,
    };
  } catch {
    return null;
  }
}

export function savePet(state: PetState): void {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(state));
  } catch {
    /* storage full or private mode */
  }
}

export function clearPet(): void {
  localStorage.removeItem(SAVE_KEY);
}
