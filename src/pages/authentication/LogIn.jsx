import { useState } from "react";
import { Link, useNavigate } from "react-router";
import facade from "../../util/apiFacade";
import Header from "../../components/nav/Header";
import Footer from "../../components/nav/Footer";
import styles from "./Auth.module.css";
import ui from "../../stylesheet/UI.module.css";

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
          setError("Wrong email or password");
        } else {
          setError("Login failed, please try again");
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
    <div className={styles.page}>
      <img src="/shield.png" alt="" className={styles.shield} />

      <div className={styles.top}>
           <Header />
      </div>

      <div className={styles.center}>
        <div className={styles.card}>
        <h1 className={styles.title}>ForeDoomWatch</h1>
        <p className={styles.subtitle}>Asset & vulnerability management</p>

        
          <form onSubmit={performLogin} className={styles.form}>
            <label htmlFor="email" className={styles.label}>Email</label>
            <br />
            <input
              type="email"
              id="email"
              placeholder="DinMail@mail.dk"
              onChange={onChange}
              className={styles.input}
              value={loginCredentials.email}
            />
            <br />

            <label htmlFor="password" className={styles.label}>Password</label>
            <br />
            <input
              type="password"
              id="password"
              placeholder="*****"
              className={styles.input}
              onChange={onChange}
              value={loginCredentials.password}
            />
            <br />

            <button type="submit"
             className={`${ui.btnBase} ${ui.btnAmber}`}>
            Log in</button>

            <p className={ui.error}>{error}</p>
          </form>
       

        <Link to="/register" className={ui.link}>New user? Create an account</Link>
        </div>
      </div>
      <Footer />
    </div>
  );
}
export default LogIn;
