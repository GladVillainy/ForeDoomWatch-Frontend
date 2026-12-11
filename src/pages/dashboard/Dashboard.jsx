import { useEffect, useState } from "react";
import FindingPanel from "../../components/FindingPanel";
import facade from "../../util/apiFacade";
import StatBox from "../../components/ui/StatBox";
import { count } from "../../util/count";

function Dashboard() {
  const [error, setError] = useState("");
  const boxes = [
    { title: "Åbne findings", field: "status", value: "OPEN" },
    { title: "CRITICAL", field: "severity", value: "CRITICAL" },
    { title: "HIGH", field: "severity", value: "HIGH" },
  ];
  const [allFinding, setAllFindings] = useState([]);

 

  //Used for the boxes to count and display
  useEffect(() => {
    facade
      .fetchData("findings")
      .then((data) => setAllFindings(data))
      .catch((err) => setError(err.message));
  }, []); //renders when side loads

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
      
      <FindingPanel />
    </div>
  );
}

export default Dashboard;
