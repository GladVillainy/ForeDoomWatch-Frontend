import Badge from "./ui/Badge";
import { formatLabel, formatDate } from "../util/format";
import { Link } from "react-router";

function FindingTable({
  findings,
  onSort,
  showHost = true,
  showSoftware = true,
}) {
  return (
    <table>
      <thead>
        <tr>
          <th>SEVERITY</th>
          {showHost && <th>SERVER NAME</th>}
          {showSoftware && (
            <th onClick={() => onSort("softwareName")}>SOFTWARE</th>
          )}
          <th>CVE</th>
          <th onClick={() => onSort("cvssScore")}>CVSS</th>
          <th>STATUS</th>
          <th onClick={() => onSort("detectedAt")}>FUNDET</th>
        </tr>
      </thead>
      <tbody>
        {findings.map((finding) => (
          <tr key={finding.findingId}>
            <td>
              <Badge label={formatLabel(finding.severity)} />
            </td>

            {showHost && (
              <td>
                <Link to={"/dashboard/servers/" + finding.hostId}>
                  {finding.hostName}
                </Link>
              </td>
            )}

            {showSoftware && (
              <td>
                <Link to={"/dashboard/software/" + finding.softwareId}>
                  {finding.softwareName}
                </Link>
              </td>
            )}

            <td>
              <Link to={"/dashboard/vulnerabilities/" + finding.cveId + "?findingId=" + finding.findingId + "&status=" + finding.status}>
                {finding.cveId}
              </Link>
            </td>
            <td>{finding.cvssScore}</td>
            <td>
              <Badge label={formatLabel(finding.status)} />
            </td>
            <td>{formatDate(finding.detectedAt)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
export default FindingTable;
