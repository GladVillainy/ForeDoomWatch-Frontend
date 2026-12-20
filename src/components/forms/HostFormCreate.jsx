import { useState } from "react";
import styles from "./Form.module.css";

function HostCreateForm({ onSubmit }) {
  const [hostname, setHostname] = useState("");
  const [hostDescription, setHostDescription] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    onSubmit({ hostname, hostDescription });
    // to reset fields
    setHostname("");
    setHostDescription("");
  }

  return (
    <div className={styles.wrapper}>
      <h2 className={styles.title}>Tilføj server</h2>
      <form onSubmit={handleSubmit} className={styles.form}>
        <label>
          Server name
          <input
            className={styles.input}
            value={hostname}
            onChange={(event) => setHostname(event.target.value)}
          />
        </label>

        <label>
          Server description
          <input
            className={styles.input}
            value={hostDescription}
            onChange={(event) => setHostDescription(event.target.value)}
          />
        </label>

        <button type="submit" className={styles.input}>
          Tilføj
        </button>
      </form>
    </div>
  );
}
export default HostCreateForm;
