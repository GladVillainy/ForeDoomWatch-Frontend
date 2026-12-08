import Badge from "./ui/Badge";
import { formatLabel, formatDate } from "../util/format";
import { Link } from "react-router";

function FindingTable({ findings, onSort }) {
  return (
    <table>
      <thead>
        <tr>
          <th>SEVERITY</th>
          <th onClick={() => onSort("softwareName")}>SOFTWARE</th>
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
            <Link to={"/dashboard/servers/" + finding.hostId}>
              {finding.hostName}
            </Link>
            <td>{finding.softwareName}</td>
            <td>{finding.cveId}</td>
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
