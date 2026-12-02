import { useState } from "react";
import { Link } from "react-router";

function Register({ register }) {
  const init = { username: "", email: "", password: "", gentagPassword: "" };
  const [registrationCredentials, setRegistrationCredentials] = useState(init);

  const performRegister = (event) => {
    event.preventDefault();
    if (registrationCredentials.password !== registrationCredentials.gentagPassword) {
      console.log("De to passwords er ikke ens");
      return;
    }
    register(
      registrationCredentials.username,
      registrationCredentials.email,
      registrationCredentials.password
    );
  };

  const onChange = (event) => {
    setRegistrationCredentials({
      ...registrationCredentials,
      [event.target.id]: event.target.value,
    });
  };

  return (
    <div className="authWrapper">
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
        </form>
      </section>

      <Link to="/login">Har du allerede en bruger? Log ind</Link>
    </div>
  );
}
export default Register;
