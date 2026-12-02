import { useState } from "react";
import { Link } from "react-router";
import Header from "../index/Header";
import Footer from "../index/Footer";

function LogIn({ login }) {
  const init = { email: "", password: "" };
  const [loginCredentials, setLoginCredentials] = useState(init);

  const performLogin = (event) => {
    event.preventDefault();
    login(loginCredentials.email, loginCredentials.password);
  };
  const onChange = (event) => {
    setLoginCredentials({
      ...loginCredentials,
      [event.target.id]: event.target.value,
    });
  };

  return (
    <div className="authPage">
      <Header/>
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
          </form>
        </section>

        <Link to="/register">Ny bruger? Opret en konto</Link>
      </div>
      <Footer/>
    </div>
  );
}
export default LogIn;
