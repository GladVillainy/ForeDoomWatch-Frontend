import { useState } from "react";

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
    <div>
      <h1>Edit server</h1>
      <form onSubmit={handleSubmit}>
        <label>
          server name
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

        <button type="submit">{submitText}</button>
      </form>
    </div>
  );
}
export default HostFormEdit;
