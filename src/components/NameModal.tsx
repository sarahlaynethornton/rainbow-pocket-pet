import { useState } from "react";
import { DEFAULT_NAME } from "../game/constants";
import styles from "./NameModal.module.css";

type Props = {
  onSubmit: (name: string) => void;
};

export function NameModal({ onSubmit }: Props) {
  const [name, setName] = useState(DEFAULT_NAME);

  return (
    <div className={styles.overlay}>
      <form
        className={styles.card}
        onSubmit={(e) => {
          e.preventDefault();
          onSubmit(name);
        }}
      >
        <h2 className={styles.title}>Name your unicorn</h2>
        <p className={styles.hint}>
          A rainbow unicorn is waiting to hatch. What will you call them?
        </p>
        <input
          className={styles.input}
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Stardust, Comet, Prism…"
          maxLength={24}
          autoFocus
        />
        <button type="submit" className={styles.btn}>
          Hatch egg
        </button>
      </form>
    </div>
  );
}
