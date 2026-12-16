import { useEffect, useState } from "react";
import facade from "../util/apiFacade";
import FindingTable from "./FindingTable";
import StatusButton from "./ui/StatusButton";

// hostId og softwareId er valgfri: er de med, filtrerer panelet på dem
function FindingsPanel({ hostId, softwareId, refresh }) {
  const [status, setStatus] = useState("ALLE");
  const [findings, setFindings] = useState([]);
  const [error, setError] = useState("");
  const [sort, setSort] = useState("cvssScore");
  const [ascending, setAscending] = useState(false);

  function handleSort(field) {
    if (field === sort) {
      setAscending(!ascending);
    } else {
      setSort(field);
      setAscending(false);
    }
  }

  useEffect(() => {
    const direction = ascending ? "asc" : "desc";
    const statusPart = status === "ALLE" ? "" : "&status=" + status;

    let hostPart = "";
    if (hostId) {
      hostPart = "&hostId=" + hostId;
    }

    let softwarePart = "";
    if (softwareId) {
      softwarePart = "&softwareId=" + softwareId;
    }

    const endpoint =
      "findings?sort=" +
      sort +
      "&order=" +
      direction +
      statusPart +
      hostPart +
      softwarePart;

    facade
      .fetchData(endpoint)
      .then((data) => setFindings(data))
      .catch((err) => setError(err.message));
  }, [status, sort, ascending, hostId, softwareId, refresh]);

  return (
    <div>
      {error && <p>{error}</p>}
      <StatusButton onSelect={setStatus} />
      <FindingTable
        findings={findings}
        onSort={handleSort}
        showHost={!hostId}
        showSoftware={!softwareId}
      />
    </div>
  );
}
export default FindingsPanel;
