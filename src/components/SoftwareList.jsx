import { useEffect, useState } from "react";
import { Link } from "react-router";
import facade from "../util/apiFacade";
import ui from "../stylesheet/UI.module.css";
function SoftwareList({ hostId }) {
const [softwares, setSoftware] = useState([]);
const [error, setError] = useState("");

  useEffect(() => {
    facade
      .fetchData("hosts/" + hostId + "/software")
      .then((data) => setSoftware(data))
      .catch((err) => setError(err.message));
  }, [hostId]);
  return (
    <div>
        <p className={ui.error}>{error}</p>
        <h2>Software</h2>
      <table>
        <thead>
          <tr>
            <th>Navn</th>
            <th>Version</th>
            <th>Vendor</th>
          </tr>
        </thead>
        <tbody>
          {softwares.map((software) => (
            <tr key={software.softwareId}>
              <td>
                <Link to={"/dashboard/software/" + software.softwareId}>
                  {software.softwareName}
                </Link>
              </td>
              <td>{software.version}</td>
              <td>{software.vendor}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
export default SoftwareList;
