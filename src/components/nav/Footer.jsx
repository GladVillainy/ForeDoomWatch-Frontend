import styles from "../../stylesheet/Footer.module.css"
/**
 * Basic funtion for the footer, used tagging and includes general information
 * @returns JSX, project name, semester, education and school
 */
function Footer() {
  return (
    <footer className={styles.footer}>
      <p className={styles.name}>ForeDoomWatch</p>
      <p>Eksamensprojekt · 3. semester · Datamatiker, EK</p>
    </footer>
  );
}
export default Footer;