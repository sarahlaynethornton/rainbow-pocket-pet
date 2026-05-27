import styles from "./CareButton.module.css";

type Props = {
  label: string;
  icon: string;
  onClick: () => void;
  disabled?: boolean;
  disabledReason?: string;
};

export function CareButton({
  label,
  icon,
  onClick,
  disabled,
  disabledReason,
}: Props) {
  const title = disabled && disabledReason ? disabledReason : label;

  return (
    <button
      type="button"
      className={styles.btn}
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      title={title}
    >
      <span className={styles.icon}>{icon}</span>
      <span className={styles.caption}>{label}</span>
    </button>
  );
}
