import { Link, useNavigate } from "react-router";
import Avatar from "./Avatar";
import { useEffect, useState } from "react";
import facade from "../../util/apiFacade";
import HostCreateForm from "../forms/HostFormCreate";
import HostFormEdit from "../forms/HostFormEdit";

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
    if (!window.confirm("Fjern server?")) return;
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
      setServer(servers.map((server) => (server.id === data.id ? data : server)));
      // luk formularen
      setEditingId(null);
    })
    .catch((err) => setError(err.message));
}

  return (
    <aside>
      <div>
        <Avatar />
      </div>
      <p>{error}</p>
      <nav>
        <Link to="/dashboard">Findings</Link>
        <h2>Servers</h2>
        <button onClick={() => setShowCreate(!showCreate)}>
          <img src="/plus.svg" alt="+"/>
        </button>
        {showCreate && <HostCreateForm onSubmit={handleCreate} />}
        <ul>
          {servers.map((server) => (
            <li key={server.id}>
              <Link to={"/dashboard/servers/" + server.id}>
                {server.hostname}
              </Link>
              <button onClick={() => handleDelete(server.id)}>
                <img src="/minus.svg" alt="-"/>
              </button>
              <button
                onClick={() =>
                  setEditingId(editingId === server.id ? null : server.id)}>
                <img src="/square-pen.svg" alt="✎"/>
              </button>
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
