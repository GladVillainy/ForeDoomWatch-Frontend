import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import facade from "../../util/apiFacade";
import FindingsPanel from "../../components/FindingPanel";
import SoftwareFormEdit from "../../components/forms/SoftwareFormEdit";

import styles from "./Software.module.css";
import ui from "../../stylesheet/UI.module.css";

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
        setShowEdit(false);
        return facade.sendData("POST", "software/" + id + "/scan");
      })
      .then(() => setRefresh(refresh + 1))
      .catch((err) => setError(err.message));
  }

  return (
    <div>
      <p className={ui.error}>{error}</p>
      {software && (
        <div>
          <div className={styles.titleRow}>
            <h1 className={styles.title}>{software.softwareName}</h1>

            <button
              className={styles.iconBtn}
              onClick={() => setShowEdit(!showEdit)}
            >
              <img src="/square-pen.svg" alt="Redigér" />
            </button>
            <button className={styles.iconBtn} onClick={() => handleDelete(id)}>
              <img src="/minus.svg" alt="Fjern" />
            </button>


          </div>
          <p className={styles.subtitle}>
            Version {software.version} · {software.vendor}
          </p>
          
          {showEdit && (
            <SoftwareFormEdit
              initialValues={software}
              onSubmit={handleEdit}
              submitText="Save"
            />
          )}

          <FindingsPanel key={refresh} softwareId={id} />
        </div>
      )}
    </div>
  );
}
export default Software;
