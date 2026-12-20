import styles from "./Badge.module.css";

function Badge({ label }) {
  
  function getColor() {
    if (label === "CRITICAL") return styles.critical;
    if (label === "HIGH") return styles.high;
    if (label === "MEDIUM") return styles.medium;
    if (label === "LOW") return styles.low;
    if (label === "OPEN") return styles.open;
    if (label === "IN PROGRESS") return styles.progress;
    if (label === "RESOLVED") return styles.resolved;
    return ""; //gray if none
  }

  return <span className={styles.badge + " " + getColor()}>{label}</span>;
}
export default Badge;