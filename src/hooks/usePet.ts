import { useCallback, useEffect, useState } from "react";
import { TICK_INTERVAL_MS } from "../game/constants";
import {
  applyAction,
  applyElapsedTime,
  createNewPet,
} from "../game/petEngine";
import { clearPet, loadPet, savePet } from "../game/persistence";
import type { CareAction, PetState } from "../game/types";

export function usePet() {
  const [pet, setPet] = useState<PetState | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const saved = loadPet();
    if (saved) {
      const hydrated = applyElapsedTime(saved);
      setPet(hydrated);
      savePet(hydrated);
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!pet || pet.isDead) return;

    const id = window.setInterval(() => {
      setPet((current) => {
        if (!current || current.isDead) return current;
        const next = applyElapsedTime(current);
        savePet(next);
        return next;
      });
    }, TICK_INTERVAL_MS);

    return () => window.clearInterval(id);
  }, [pet?.isDead]);

  const persist = useCallback((state: PetState) => {
    setPet(state);
    savePet(state);
  }, []);

  const startPet = useCallback((name: string) => {
    clearPet();
    const fresh = createNewPet(name);
    persist(fresh);
  }, [persist]);

  const dispatch = useCallback(
    (action: CareAction) => {
      setPet((current) => {
        if (!current) return current;
        const next = applyAction(current, action);
        savePet(next);
        return next;
      });
    },
    [],
  );

  const restart = useCallback(() => {
    clearPet();
    setPet(null);
  }, []);

  return {
    pet,
    ready,
    startPet,
    dispatch,
    restart,
    persist,
  };
}
