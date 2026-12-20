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
            Opret konto
          </Link>
        </div>
      </nav>

      <section className={styles.hero}>
        <div>
          <h1 className={styles.title}>
            Du kan ikke beskytte det, du ikke kan se
          </h1>
          <p className={styles.lead}>
            Tag ejerskab over dine maskiner. ForeDoomWatch finder de kendte
            sårbarheder i din software og samler dem på ét sted, så du ved, hvad
            der skal opdateres først.
          </p>
          <div className={ui.buttons}>
            <Link to="/login" className={ui.btnBase}>
              Login
            </Link>
            <Link to="/register" className={`${ui.btnBase} ${ui.btnAmber}`}>
              Opret Konto
            </Link>
          </div>
        </div>

        <div className={styles.card}>
          <div className={styles.cardHead}>
            <h3 className={styles.cardTitle}>Åbne findings</h3>
            <p className={styles.sorted}>↓ Sorteret efter CVE score</p>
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
        <h2 className={styles.howTitle}>Sådan virker det</h2>

        <div className={styles.steps}>
            <div className={styles.step}>  
            <span className={styles.number}>1</span>
            <h3 className={styles.stepTitle}>Registrér dine maskiner</h3>
            <p className={styles.stepText}>
              Opret en maskine og tilføj den software og version, der kører på
              den.
            </p>
          </div>
            <div className={styles.step}>  
            <span className={styles.number}>2</span>
            <h3 className={styles.stepTitle}>Scan mod NVD</h3>
            <p className={styles.stepText}>
              Systemet slår hver software og version op i NVD og opretter en
              finding for hver kendt CVE.
            </p>
          </div>
            <div className={styles.step}>  
            <span className={styles.number}>3</span>
            <h3 className={styles.stepTitle}>Følg op på findings</h3>
            <p className={styles.stepText}>
              Se alt på tværs af maskiner, sorteret efter severity, og skift
              status fra Open til Resolved.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
export default FrontPage;
