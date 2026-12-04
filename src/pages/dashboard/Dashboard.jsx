import { useEffect, useState } from "react";
import FindingTable from "../../components/FindingTable";
import facade from "../../util/apiFacade";
import StatBox from "../../components/ui/StatBox";
import { count } from "../../util/count";
import StatusButton from "../../components/ui/StatusButton"

function Dashboard() {
  const [status, setStatus] = useState("ALLE");
  const [findings, setFindings] = useState([]);
  const [error, setError] = useState("");
  const boxes = [
    { title: "Åbne findings", field: "status", value: "OPEN" },
    { title: "CRITICAL", field: "severity", value: "CRITICAL" },
    { title: "HIGH", field: "severity", value: "HIGH" },
  ];
  const[allFinding, setAllFindings] = useState([]);

  //Used for the boxes to count and display
  useEffect(() => {
    facade.fetchData("finding/cvss/desc")
    .then((data) => setAllFindings(data))
    .catch((err) => setError(err.message))
  }, []); //renders when side loads

  //used for table
  useEffect(() => {
    const endpoint =
      status === "ALLE" ? "findings/cvss/desc" : "findings?status=" + status;

    facade
      .fetchData(endpoint)
      .then((data) => setFindings(data))
      .catch((err) => setError(err.message));
  }, [status]); //reacts when status change

  return (
    <div>
      <h1>Findings</h1>
      {error && <p>{error}</p>}
      <div className="statRow">
        {boxes.map((box) => (
          <StatBox
            key={box.title}
            title={box.title}
            value={count(allFinding, box.field, box.value)}
          />
        ))}
      </div>
      <StatusButton onSelect={setStatus} />
      <FindingTable findings={findings} />
    </div>
  );
}
export default Dashboard;