import Badge from "./ui/Badge";
import {formatLabel, formatDate} from "../util/format";

function FindingTable({ findings }) {
  return (
    <table>
      <thead>
        <tr>
          <th>SEVERITY</th>
          <th>SOFTWARE</th>
          <th>CVE</th>
          <th>CVSS</th>
          <th>STATUS</th>
          <th>FUNDET</th>
        </tr>
      </thead>
      <tbody>
        {findings.map((finding) => (
          <tr key={finding.findingId}>
            <td>
              <Badge label={formatLabel(finding.severity)} />
            </td>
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
