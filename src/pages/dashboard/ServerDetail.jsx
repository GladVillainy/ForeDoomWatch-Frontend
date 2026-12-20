import { useEffect, useState } from "react";
import { useParams } from "react-router";
import facade from "../../util/apiFacade";
import FindingsPanel from "../../components/FindingPanel";
import SoftwareList from "../../components/SoftwareList";
import SoftwareCreateForm from "../../components/forms/SoftwareFromCreate";

import styles from "./ServerDetail.module.css";
import ui from "../../stylesheet/UI.module.css";

function ServerDetail() {
  const { id } = useParams();
  const [host, setHost] = useState(null);
  const [error, setError] = useState("");
  const [refresh, setRefresh] = useState(0);
  const [showCreate, setShowCreate] = useState(false);

  useEffect(() => {
    facade
      .fetchData("hosts/" + id)
      .then((data) => setHost(data))
      .catch((err) => setError(err.message));
  }, [id]);

  function handleCreate(values) {
    facade
      .sendData("POST", "hosts/" + id + "/software", values)
      .then(() => {
        setRefresh(refresh + 1);
        setShowCreate(false);
      })
      .catch((err) => setError(err.message));
  }

    return (
    <div>
      <p className={ui.error}>{error}</p>
      {host && (
        <div>
          <h1 className={styles.title}>{host.hostname}</h1>
          <p className={styles.subtitle}>{host.hostDescription}</p>

          <div className={styles.sectionHead}>
            <button
              className={styles.addBtn}
              onClick={() => setShowCreate(!showCreate)}
            >
              + Add Software
            </button>
          </div>
          {showCreate && <SoftwareCreateForm onSubmit={handleCreate} />}
          <SoftwareList key={refresh} hostId={id} />
          <FindingsPanel refresh={refresh} hostId={id} />
        </div>
      )}
    </div>
  );
}
export default ServerDetail;