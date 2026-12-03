import { useState } from "react";
import { Link, useNavigate } from "react-router";
import facade from "../../util/apiFacade";
import Header from "../../components/nav/Header";
import Footer from "../../components/nav/Footer";

function LogIn() {
  const init = { email: "", password: "" };
  const [loginCredentials, setLoginCredentials] = useState(init);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const performLogin = (event) => {
    event.preventDefault();
    facade
      .login(loginCredentials.email, loginCredentials.password)
      .then(() => {
        navigate("/Dashboard");
      })
      .catch((err) => {
        if (err.status === 401) {
          setError("Forkert email eller adgangskode");
        } else {
          setError("Login fejlede, prøv igen");
        }
      });
  };

  const onChange = (event) => {
    setLoginCredentials({
      ...loginCredentials,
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
          <form onSubmit={performLogin}>
            <label htmlFor="email">Email</label>
            <br />
            <input
              type="email"
              id="email"
              onChange={onChange}
              value={loginCredentials.email}
            />
            <br />

            <label htmlFor="password">Password</label>
            <br />
            <input
              type="password"
              id="password"
              onChange={onChange}
              value={loginCredentials.password}
            />
            <br />

            <button type="submit">Log ind</button>
            <p>{error}</p>
          </form>
        </section>

        <Link to="/register">Ny bruger? Opret en konto</Link>
      </div>
      <Footer />
    </div>
  );
}
export default LogIn;
