import { useState } from "react";
import styles from "./Form.module.css";

function HostFormEdit({ initialValues, onSubmit, submitText }) {
  const [hostname, setHostname] = useState(
    initialValues ? initialValues.hostname : "",
  );
  const [hostDescription, setHostDescription] = useState(
    initialValues ? initialValues.hostDescription : "",
  );

  function handleSubmit(event) {
    event.preventDefault();
    onSubmit({ hostname, hostDescription });
  }
  return (
    <div className={styles.wrapper}>
      <h1 className={styles.title}>Edit server</h1>
      <form onSubmit={handleSubmit} className={styles.form}>
        <label className={styles.label}>
          server name
          <input
            className={styles.input}
            value={hostname}
            onChange={(event) => setHostname(event.target.value)}
          />
        </label>

        <label className={styles.label}>
          Server description
          <input
            className={styles.input}
            value={hostDescription}
            onChange={(event) => setHostDescription(event.target.value)}
          />
        </label>

        <button type="submit" className={styles.submit}>
          {submitText}
        </button>
      </form>
    </div>
  );
}
export default HostFormEdit;
