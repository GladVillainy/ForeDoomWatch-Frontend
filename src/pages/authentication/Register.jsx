import { useState } from "react";
import { Link, useNavigate } from "react-router";
import facade from "../../util/apiFacade";
import Header from "../../components/nav/Header";
import Footer from "../../components/nav/Footer";

function Register() {
  const init = { username: "", email: "", password: "", gentagPassword: "" };
  const [registrationCredentials, setRegistrationCredentials] = useState(init);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const performRegister = (event) => {
    event.preventDefault();
    facade
      .register(
        registrationCredentials.username,
        registrationCredentials.email,
        registrationCredentials.password,
      )
      .then(() => {
        navigate("/Dashboard");
      })
      .catch((err) => {
        if (err.status === 409) {
          setError("Der findes allerede en konto med denne email addresse.");
        } else if (err.status === 400) {
          setError("Tjek om dit password eller din email er udfyldt rigtigt.");
        } else {
          setError("Kunne ikke oprette konto, prøv igen");
        }
      });
  };

  const onChange = (event) => {
    setRegistrationCredentials({
      ...registrationCredentials,
      [event.target.id]: event.target.value,
    });
  };

  return (
    <div className="authPage">
      <Header />
      <div className="authForm">
        <h1>ForeDoomWatch</h1>
        <p>Asset- & sårbarhedsstyring</p>

        <section>
          <form onSubmit={performRegister}>
            <label htmlFor="username">Username</label>
            <br />
            <input
              type="text"
              id="username"
              onChange={onChange}
              value={registrationCredentials.username}
            />
            <br />

            <label htmlFor="email">Email</label>
            <br />
            <input
              type="email"
              id="email"
              onChange={onChange}
              value={registrationCredentials.email}
            />
            <br />

            <label htmlFor="password">Password</label>
            <br />
            <input
              type="password"
              id="password"
              onChange={onChange}
              value={registrationCredentials.password}
            />
            <br />

            <label htmlFor="gentagPassword">Gentag password</label>
            <br />
            <input
              type="password"
              id="gentagPassword"
              onChange={onChange}
              value={registrationCredentials.gentagPassword}
            />
            <br />

            <button type="submit">Opret konto</button>
            <p>{error}</p>
          </form>
        </section>

        <Link to="/login">Har du allerede en bruger? Log ind</Link>
      </div>
      <Footer />
    </div>
  );
}
export default Register;
