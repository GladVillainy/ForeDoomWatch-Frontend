import { useState } from "react";
import styles from "./Form.module.css";

function SoftwareForm({ initialValues, onSubmit, submitText }) {
const [softwareName, setSoftwareName] = useState(initialValues ? initialValues.softwareName : "")
  const [vendor, setVendor] = useState(initialValues ? initialValues.vendor : "")
  const [version, setVersion] = useState(initialValues ? initialValues.version : "")

  function handleSubmit(event){
    event.preventDefault();
    onSubmit({softwareName, vendor, version })
  }
return (
  <div className={styles.wrapper}>
    <h1 className={styles.title}>Edit software</h1>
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

   <button type="submit" className={styles.submit}>{submitText}</button>
  </form>
  </div>
)
}
export default SoftwareForm