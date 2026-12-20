import { Link } from "react-router";
import styles from "../../stylesheet/Header.module.css"

/**
 * A simple function used for headers
 * @returns a logo and project name, both are clickle and links to index.
 */
function Header() {
  return (
    <header>
      <Link to="/"className={styles.logo}>
        <img src="/logo.png" alt="" />
          <span className={styles.title}>ForeDoomWatch</span>
      </Link>
    </header>
  );
}
export default Header