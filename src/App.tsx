import { useState } from "react";
import type { CareAction } from "./game/types";
import { usePet } from "./hooks/usePet";
import { EtherealBackground } from "./components/EtherealBackground";
import { GameOverScreen } from "./components/GameOverScreen";
import { NameModal } from "./components/NameModal";
import { PetDevice } from "./components/PetDevice";
import "./styles/global.css";
import styles from "./App.module.css";

function App() {
  const { pet, ready, startPet, dispatch, restart } = usePet();
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [lastAction, setLastAction] = useState<CareAction | null>(null);

  const handleAction = (action: CareAction) => {
    setLastAction(action);
    dispatch(action);
    if (action === "play") {
      window.setTimeout(() => setLastAction(null), 2000);
    }
  };

  if (!ready) {
    return null;
  }

  return (
    <div className="page">
      <EtherealBackground />

      {!pet && (
        <div className="app">
          <h1 className="appTitle">Rainbow Pocket Pet</h1>
          <NameModal onSubmit={startPet} />
        </div>
      )}

      {pet?.isDead && (
        <div className="app">
          <GameOverScreen
            name={pet.name}
            onRestart={() => {
              restart();
            }}
          />
        </div>
      )}

      {pet && !pet.isDead && (
        <div className="app">
          <h1 className="appTitle">Rainbow Pocket Pet</h1>
          <p className={styles.subtitle}>Caring for {pet.name} the unicorn</p>
          <PetDevice
            pet={pet}
            onAction={handleAction}
            soundEnabled={soundEnabled}
            lastAction={lastAction}
          />
          <label className={styles.soundToggle}>
            <input
              type="checkbox"
              checked={soundEnabled}
              onChange={(e) => setSoundEnabled(e.target.checked)}
            />
            Sound effects
          </label>
        </div>
      )}
    </div>
  );
}

export default App;
