import { Link } from "react-router";
import Avatar from "./Avatar";
import { useEffect, useState } from "react";
import facade from "../../util/apiFacade";

function Sidebar() {
const [server, setServer] = useState([]);
const [error, setError] = useState("");

  useEffect(() => {
    facade.fetchData("hosts")
    .then((data) => setServer(data))
    .catch((err) => setError(err.message))
  },[]);

   return (
    <aside>
      <div>
        <Avatar />
      </div>
      <p>{error}</p>
      <nav>
        <Link to="/dashboard">Findings</Link>
        <h2>Maskiner</h2>
        <ul>
          {server.map((machine) => (
            <li key={machine.id}>
              <Link to={"/dashboard/servers/" + machine.id}>
                {machine.hostname}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}
export default Sidebar;