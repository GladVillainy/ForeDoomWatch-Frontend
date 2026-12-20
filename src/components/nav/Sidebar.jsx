import { Link, useNavigate } from "react-router";
import Avatar from "./Avatar";
import { useEffect, useState } from "react";
import facade from "../../util/apiFacade";
import HostCreateForm from "../forms/HostFormCreate";
import HostFormEdit from "../forms/HostFormEdit";

import ui from "../../stylesheet/UI.module.css";
import styles from "./Sidebar.module.css";

function Sidebar() {
  const [servers, setServer] = useState([]);
  const [error, setError] = useState("");
  const [showCreate, setShowCreate] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const navigate = useNavigate();
  useEffect(() => {
    facade
      .fetchData("hosts")
      .then((data) => setServer(data))
      .catch((err) => setError(err.message));
  }, []);

  function handleCreate(values) {
    facade
      .sendData("POST", "hosts", values)
      .then((data) => setServer([...servers, data])) //adds server last
      .then(() => setShowCreate(false)) //closes create
      .catch((err) => setError(err.message));
  }

  function handleDelete(hostId) {
    if (!window.confirm("Remove server?")) return;
    facade
      .sendData("DELETE", "hosts/" + hostId)
      .then(() => setServer(servers.filter((server) => server.id !== hostId)))
      .then(() => navigate("/dashboard"))
      .catch((err) => setError(err.message));
  }

  function handleEdit(values) {
    facade
      .sendData("PUT", "hosts/" + editingId, values)
      .then((data) => {
        // replace old with new
        setServer(
          servers.map((server) => (server.id === data.id ? data : server)),
        );
        // luk formularen
        setEditingId(null);
      })
      .catch((err) => setError(err.message));
  }

  return (
    <aside className={styles.sidebar}>
        <img src="/shield.png" alt="" className={styles.shield} />
      <Avatar />
      <p className={ui.error}>{error}</p>

      <nav className={styles.nav}>
        <Link to="/dashboard" className={styles.link}>
          Findings
        </Link>
        <div className={styles.sectionHead}>
          <h2 className={styles.sectionTitle}>Servers</h2>

          <button
            className={styles.iconBtn}
            onClick={() => setShowCreate(!showCreate)}
          >
            <img src="/plus.svg" alt="+" />
          </button>
        </div>
        {showCreate && <HostCreateForm onSubmit={handleCreate} />}
        <ul className={styles.list}>
          {servers.map((server) => (
            <li key={server.id}>
              <div className={styles.item}>
                <Link
                  to={"/dashboard/servers/" + server.id}
                  className={styles.itemLink}
                >
                  {server.hostname}
                </Link>

                <button
                  className={styles.iconBtn}
                  onClick={() => handleDelete(server.id)}
                >
                  <img src="/minus.svg" alt="-" />
                </button>
                <button
                className={styles.iconBtn}
                  onClick={() =>
                    setEditingId(editingId === server.id ? null : server.id)
                  }
                >
                  <img src="/square-pen.svg" alt="✎" />
                </button>
              </div>
                {editingId === server.id && (
                  <HostFormEdit
                    initialValues={server}
                    onSubmit={handleEdit}
                    submitText={"Edit"}
                  />
                )}
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}
export default Sidebar;
