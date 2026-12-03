import Badge from "./Badge";
import FormatLabel from "../util/FormatLabel";
import FormatDate from "../util/FormatDate";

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
              <Badge label={FormatLabel(finding.severity)} />
            </td>
            <td>{finding.softwareName}</td>
            <td>{finding.cveId}</td>
            <td>{finding.cvssScore}</td>
            <td>
              <Badge label={FormatLabel(finding.status)} />
            </td>
            <td>{FormatDate(finding.detectedAt)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
export default FindingTable;
