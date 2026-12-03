import { Link } from "react-router";
import Avatar from "./Avatar";

function Sidebar() {
  const machines = [
    { id: 1, name: "web-prod-01" },
    { id: 2, name: "db-prod-01" },
    { id: 3, name: "ci-runner-01" },
    { id: 4, name: "backup-01" },
  ];

  return (
    <aside>
      <div>
        <Avatar />
      </div>

      <nav>
        <Link to="/dashboard">Findings</Link>
        <h2>Maskiner</h2>
        <ul>
          {machines.map((machine) => (
            <li key={machine.id}>
              <Link to={"/dashboard/machines/" + machine.id}>
                {machine.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}

export default Sidebar;