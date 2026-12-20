import { useState } from "react";
import { Link, useNavigate } from "react-router";
import facade from "../../util/apiFacade";
import Header from "../../components/nav/Header";
import Footer from "../../components/nav/Footer";
import styles from "./Auth.module.css";
import ui from "../../stylesheet/UI.module.css";

function Register() {
  const init = { username: "", email: "", password: "" };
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
          setError("An account with this email address already exists.");
        } else if (err.status === 400) {
          setError("Check that your password and email are filled in correctly.");
        } else {
          setError("Could not create account, please try again");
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
    <div className={styles.page}>
      <img src="/shield.png" alt="" className={ui.shield} />
      <div className={styles.top}>
        <Header />
      </div>

      <div className={styles.center}>
        <div className={styles.card}>
          <h1 className={styles.title}>ForeDoomWatch</h1>
          <p className={styles.subtitle}>Asset- & sårbarhedsstyring</p>

          <form onSubmit={performRegister} className={styles.form}>
            <label htmlFor="username" className={styles.label}>
              Username
            </label>
            <br />
            <input
              className={styles.input}
              type="text"
              id="username"
              onChange={onChange}
              value={registrationCredentials.username}
            />
            <br />

            <label htmlFor="email" className={styles.label}>
              Email
            </label>
            <br />
            <input
              className={styles.input}
              type="email"
              id="email"
              placeholder="DinMail@mail.dk"
              onChange={onChange}
              value={registrationCredentials.email}
            />
            <br />

            <label htmlFor="password" className={styles.label}>
              Password
            </label>
            <br />
            <input
              className={styles.input}
              type="password"
              placeholder="*****"
              id="password"
              onChange={onChange}
              value={registrationCredentials.password}
            />

            <button
              type="submit"
              className={`${ui.btnBase} ${ui.btnAmber} ${styles.submit}`}
            >
              Sign up
            </button>

            <p className={styles.error}>{error}</p>
          </form>

          <Link to="/login" className={styles.link}>Already have an account? Log in</Link>
        </div>
      </div>
      <Footer />
    </div>
  );
}
export default Register;
