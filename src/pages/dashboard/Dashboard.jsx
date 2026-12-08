import { useEffect, useState } from "react";
import FindingTable from "../../components/FindingTable";
import facade from "../../util/apiFacade";
import StatBox from "../../components/ui/StatBox";
import { count } from "../../util/count";
import StatusButton from "../../components/ui/StatusButton";

function Dashboard() {
  const [status, setStatus] = useState("ALLE");
  const [findings, setFindings] = useState([]);
  const [error, setError] = useState("");
  const [sort, setSort] = useState("cvssScore");
  const [ascending, setAscending] = useState(false);
  const boxes = [
    { title: "Åbne findings", field: "status", value: "OPEN" },
    { title: "CRITICAL", field: "severity", value: "CRITICAL" },
    { title: "HIGH", field: "severity", value: "HIGH" },
  ];
  const [allFinding, setAllFindings] = useState([]);

  function handleSort(field) {
    if (field === sort) {
      setAscending(!ascending);
    } else {
      setSort(field);
      setAscending(false);
    }
  }

  //Used for the boxes to count and display
  useEffect(() => {
    facade
      .fetchData("findings")
      .then((data) => setAllFindings(data))
      .catch((err) => setError(err.message));
  }, []); //renders when side loads

  //Used for tables
  useEffect(() => {
    const direction = ascending ? "asc" : "desc";
    const statusPart = status === "ALLE" ? "" : "&status=" + status;
    const endpoint =
      "findings?sort=" + sort + "&order=" + direction + statusPart;

    facade
      .fetchData(endpoint)
      .then((data) => setFindings(data))
      .catch((err) => setError(err.message));
  }, [status, sort, ascending]);

  return (
    <div>
      <h1>Findings</h1>
      <p>{error}</p>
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
      <FindingTable findings={findings} onSort={handleSort} />
    </div>
  );
}

export default Dashboard;
