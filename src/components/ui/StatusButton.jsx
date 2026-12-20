import styles from "./StatusButton.module.css";

function StatusButton({ onSelect }) {
  return (
    <div className={styles.row}>
      <button className={styles.select} onClick={() => onSelect("ALLE")}>Alle</button>
      <button className={styles.select} onClick={() => onSelect("OPEN")}>Open</button>
      <button className={styles.select} onClick={() => onSelect("IN_PROGRESS")}>In Progress</button>
      <button className={styles.select} onClick={() => onSelect("RESOLVED")}>Resolved</button>
    </div>
  );
}

export default StatusButton;