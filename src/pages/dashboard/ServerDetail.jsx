import { useEffect, useState } from "react";
import { useParams } from "react-router";
import facade from "../../util/apiFacade";
import FindingsPanel from "../../components/FindingPanel";
import SoftwareList from "../../components/SoftwareList";


function ServerDetail() {
  const { id } = useParams();
  const [host, setHost] = useState({});
  const [error, setError] = useState("");

  useEffect(() => {
    facade
      .fetchData("hosts/" + id)
      .then((data) => setHost(data))
      .catch((err) => setError(err.message));
  }, [id]);

return (
  <div>
    <SoftwareList hostId={id}/>
    <p>{error}</p>
    {host && (
      <div>
        <h1>{host.hostname}</h1>
        <p>{host.hostDescription}</p>
        <FindingsPanel hostId={id} />
      </div>
    )}
  </div>
);
}
export default ServerDetail;
