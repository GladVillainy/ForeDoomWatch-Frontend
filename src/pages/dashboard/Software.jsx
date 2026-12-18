import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import facade from "../../util/apiFacade";
import FindingsPanel from "../../components/FindingPanel";
import SoftwareFormEdit from "../../components/forms/SoftwareFormEdit";

function Software() {
  const { id } = useParams();
  const [software, setSoftware] = useState(null);
  const [error, setError] = useState("");
  const [refresh, setRefresh] = useState(0);
  const [showEdit, setShowEdit] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    facade
      .fetchData("software/" + id)
      .then((data) => setSoftware(data))
      .catch((err) => setError(err.message));
  }, [id]);

  function handleDelete(softwareId) {
    if (!window.confirm("Fjern software?")) return;
    facade
      .sendData("DELETE", "software/" + softwareId)
      .then(() => navigate("/dashboard"))
      .catch((err) => setError(err.message));
  }

  function handleEdit(values) {
    facade
      .sendData("PUT", "software/" + id, values)
      .then((data) => {
        setSoftware(data);
        setShowEdit(false)
        return facade.sendData("POST", "software/" + id + "/scan");
      })
      .then(() => setRefresh(refresh + 1))
      .catch((err) => setError(err.message));
  }

  return (
    <div>
      {error && <p>{error}</p>}
      {software && (
        <div>
          <button onClick={() => setShowEdit(!showEdit)}>
            <img src="/square-pen.svg" alt="✎"/>
          </button>
          {showEdit && (
            <SoftwareFormEdit
              initialValues={software}
              onSubmit={handleEdit}
              submitText="Save"
            />
          )}
          <button onClick={() => handleDelete(id)}>
            <png src="/minus.svg" alt="-"/>
          </button>
          <h1>{software.softwareName}</h1>
          <p>{software.version}</p>
          <p>{software.vendor}</p>
          <FindingsPanel key={refresh} softwareId={id} />
        </div>
      )}
    </div>
  );
}
export default Software;
