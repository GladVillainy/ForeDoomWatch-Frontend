import { useState } from "react";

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
    <div>
      <h2>Tilføj server</h2>
      <form onSubmit={handleSubmit}>
        <label>
          Server name
          <input
            value={hostname}
            onChange={(event) => setHostname(event.target.value)}
          />
        </label>

        <label>
          Server description
          <input
            value={hostDescription}
            onChange={(event) => setHostDescription(event.target.value)}
          />
        </label>

        <button type="submit">Tilføj</button>
      </form>
    </div>
  );
}
export default HostCreateForm;