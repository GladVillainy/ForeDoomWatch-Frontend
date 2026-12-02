import { Link } from "react-router";
import Header from "../components/Header"
import Footer from "../components/Footer"

function FrontPage() {
  return (
    <div className="frontpageWrapper">
      <nav>
        <img src="/logo.png" alt="" />
        <Header/>

        <Link to="/login" className="auth">
          Login
        </Link>
        <Link to="/register" className="auth">
          Opret Konto
        </Link>
      </nav>
      <section>
        <h1>Du kan ikke beskytte det, du ikke kan se</h1>
        <p>
          Tag ejerskab over dine maskiner. ForeDoomWatch finder de kendte
          sårbarheder i din software og samler dem på ét sted, så du ved, hvad
          der skal opdateres først.
        </p>
        <Link to="/login" className="auth">
          Login
        </Link>
        <Link to="/register" className="auth">
          Opret Konto
        </Link>

        <div>
          <h3>Åbne findings</h3>
          <p>↓ Sorteret efter severity</p>

          <div>
            <span>Critical</span>
            <p>CVE-2021-44228</p>
            <p>Apache Log4j 2.14.1</p>
            <span>Open</span>
          </div>
          <div>
            <span>High</span>
            <p>CVE-2018-1000861</p>
            <p>Jenkins 2.303</p>
            <span>In progress</span>
          </div>
          <div>
            <span>Medium</span>
            <p>CVE-2021-41617</p>
            <p>OpenSSH 8.9p1</p>
            <span>Resolved</span>
          </div>
        </div>
      </section>

      <section>
        <h2>Sådan virker det</h2>

        <div>
          <span>1</span>
          <h3>Registrér dine maskiner</h3>
          <p>
            Opret en maskine og tilføj den software og version, der kører på
            den.
          </p>
        </div>
        <div>
          <span>2</span>
          <h3>Scan mod NVD</h3>
          <p>
            Systemet slår hver software og version op i NVD og opretter en
            finding for hver kendt CVE.
          </p>
        </div>
        <div>
          <span>3</span>
          <h3>Følg op på findings</h3>
          <p>
            Se alt på tværs af maskiner, sorteret efter severity, og skift
            status fra Open til Resolved.
          </p>
        </div>
      </section>
      <Footer/>
    </div>
  );
}
export default FrontPage;
