import { useState } from "react";

function SoftwareForm({ initialValues, onSubmit, submitText }) {
const [softwareName, setSoftwareName] = useState(initialValues ? initialValues.softwareName : "")
  const [vendor, setVendor] = useState(initialValues ? initialValues.vendor : "")
  const [version, setVersion] = useState(initialValues ? initialValues.version : "")

  function handleSubmit(event){
    event.preventDefault();
    onSubmit({softwareName, vendor, version })
  }
return (
  <div>
    <h1>Edit software</h1>
  <form onSubmit={handleSubmit}>
    <label>
      Software name
      <input
      value={softwareName}
      onChange={(event) => setSoftwareName(event.target.value)}
      />
    </label>

    <label>
      Vendor
      <input
      value={vendor}
      onChange={(event) => setVendor(event.target.value)}
      />
    </label>
   
   <label>
    Version number
    <input
    value={version}
    onChange={(event) => setVersion(event.target.value)}
   />
   </label>

   <button type="submit">{submitText}</button>
  </form>
  </div>
)
}
export default SoftwareForm