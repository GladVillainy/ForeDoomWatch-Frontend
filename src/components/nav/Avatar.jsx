import { useState } from "react";
import { Link, useNavigate } from "react-router";
import facade from "../../util/apiFacade";
import styles from "./Avatar.module.css";
function Avatar() {
  const [status, setStatus] = useState(false);
  const navigate = useNavigate();

  const initial = () => {
    const username = facade.getUsername();
    if (username) {
      return username.charAt(0).toLocaleUpperCase();
    }
    return "?";
  };

  const handleLogout = () => {
    facade.logout();
    navigate("/");
  };

  return (
    <div
      className={styles.wrapper}
      onClick={() => setStatus(true)}
      onMouseLeave={() => setStatus(false)}
    >
      <span className={styles.circle}>{initial()}</span>
      {status && (
        <div className={styles.menu}>
          <Link to="/profile" className={styles.menuItem}>
            Profile
          </Link>
          <button onClick={handleLogout} className={styles.menuItem}>
            Log out
          </button>
        </div>
      )}
    </div>
  );
}

export default Avatar;
