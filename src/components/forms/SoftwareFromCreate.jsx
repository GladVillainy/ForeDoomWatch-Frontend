import { useState } from "react";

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
    <div>
      <h2>Tilføj software</h2>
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

        <button type="submit">Tilføj</button>
      </form>
    </div>
  );
}
export default SoftwareCreateForm;