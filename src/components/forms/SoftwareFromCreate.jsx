import { useState } from "react";
import styles from "./Form.module.css";

function SoftwareCreateForm({ onSubmit }) {
  const [softwareName, setSoftwareName] = useState("");
  const [vendor, setVendor] = useState("");
  const [version, setVersion] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    onSubmit({ softwareName, vendor, version });
    // to reset fields
    setSoftwareName("");
    setVendor("");
    setVersion("");
  }

  return (
    <div className={styles.wrapper}>
      <h2 className={styles.title}>Add Software</h2>
      <form onSubmit={handleSubmit} className={styles.form}>
        <label className={styles.label}>
          Software name
          <input
            className={styles.input}
            value={softwareName}
            onChange={(event) => setSoftwareName(event.target.value)}
          />
        </label>

        <label className={styles.label}>
          Vendor
          <input
            className={styles.input}
            value={vendor}
            onChange={(event) => setVendor(event.target.value)}
          />
        </label>

        <label className={styles.label}>
          Version number
          <input
            className={styles.input}
            value={version}
            onChange={(event) => setVersion(event.target.value)}
          />
        </label>

        <button type="submit" className={styles.submit}>
          Tilføj
        </button>
      </form>
    </div>
  );
}
export default SoftwareCreateForm;
