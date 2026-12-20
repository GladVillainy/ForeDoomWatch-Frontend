import { Link } from "react-router";
import Header from "../components/nav/Header";
import Footer from "../components/nav/Footer";
import styles from "../stylesheet/index.module.css";
import ui from "../stylesheet/UI.module.css";
function FrontPage() {
  return (
    <div className={styles.page}>
      <img src="/shield.png" alt="" className={styles.shield} />
      <nav className={styles.nav}>
        <Header />
        <div className={ui.buttons}>
          <Link to="/login" className={ui.btnBase}>
            Log ind
          </Link>
          <Link to="/register" className={`${ui.btnBase} ${ui.btnAmber}`}>
            Sign up
          </Link>
        </div>
      </nav>

      <section className={styles.hero}>
        <div>
          <h1 className={styles.title}>You can't protect what you can't see</h1>
          <p className={styles.lead}>
            Take ownership of your machines. ForeDoomWatch finds the known
            vulnerabilities in your software and gathers them in one place, so
            you know what to update first.
          </p>
          <div className={ui.buttons}>
            <Link to="/login" className={ui.btnBase}>
              Log in
            </Link>
            <Link to="/register" className={`${ui.btnBase} ${ui.btnAmber}`}>
              Sign up
            </Link>
          </div>
        </div>

        <div className={styles.card}>
          <div className={styles.cardHead}>
            <h3 className={styles.cardTitle}>Open findings</h3>
            <p className={styles.sorted}>↓ Sort by CVE score</p>
          </div>

          <div className={styles.row}>
            <span className={`${styles.badge} ${styles.critical}`}>
              Critical
            </span>
            <div>
              <p className={styles.cve}>CVE-2021-44228</p>
              <p className={styles.software}>Apache Log4j 2.14.1</p>
            </div>
            <span className={`${styles.badge} ${styles.open}`}>Open</span>
          </div>
          <div className={styles.row}>
            <span className={`${styles.badge} ${styles.high}`}>High</span>
            <div>
              <p className={styles.cve}>CVE-2018-1000861</p>
              <p className={styles.software}>Jenkins 2.303</p>
            </div>
            <span className={`${styles.badge} ${styles.progress}`}>
              In progress
            </span>
          </div>
          <div className={styles.row}>
            <span className={`${styles.badge} ${styles.medium}`}>Medium</span>
            <div>
              <p className={styles.cve}>CVE-2021-41617</p>
              <p className={styles.software}>OpenSSH 8.9p1</p>
            </div>
            <span className={`${styles.badge} ${styles.resolved}`}>
              Resolved
            </span>
          </div>
        </div>
      </section>

      <section className={styles.how}>
        <h2 className={styles.howTitle}>How it works</h2>

        <div className={styles.steps}>
          <div className={styles.step}>
            <span className={styles.number}>1</span>
            <h3 className={styles.stepTitle}>Register your server</h3>
            <p className={styles.stepText}>
              Create a machine and add the software and version running on it.
            </p>
          </div>
          <div className={styles.step}>
            <span className={styles.number}>2</span>
            <h3 className={styles.stepTitle}>Scan against NVD</h3>
            <p className={styles.stepText}>
              The system looks up each software and version in NVD and creates a
              finding for every known CVE.
            </p>
          </div>
          <div className={styles.step}>
            <span className={styles.number}>3</span>
            <h3 className={styles.stepTitle}>Follow up on findings</h3>
            <p className={styles.stepText}>
              See everything across machines, sorted by severity, and change
              status from Open to Resolved.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
export default FrontPage;
