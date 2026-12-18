import { useEffect, useState } from "react";
import { useParams } from "react-router";
import facade from "../../util/apiFacade";
import FindingsPanel from "../../components/FindingPanel";
import SoftwareList from "../../components/SoftwareList";
import SoftwareCreateForm from "../../components/forms/SoftwareFromCreate"

function ServerDetail() {
  const { id } = useParams();
  const [host, setHost] = useState(null);
  const [error, setError] = useState("");
  const [refresh, setRefresh] = useState(0);
  const [showCreate, setShowCreate] = useState(false)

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
      <p>{error}</p>
      {host && (
        <div>
          <h1>{host.hostname}</h1>
          <p>{host.hostDescription}</p>

          <SoftwareList key={refresh} hostId={id} />
          <button onClick={() => setShowCreate(!showCreate)}>
            <img src="/plus.svg" alt="+"/>
          </button>
          {showCreate && <SoftwareCreateForm onSubmit={handleCreate} />}
          
          <FindingsPanel refresh={refresh} hostId={id} />
        </div>
      )}
    </div>
  );
}
export default ServerDetail;