import Badge from "./ui/Badge";
import { formatLabel, formatDate } from "../util/format";
import { Link } from "react-router";
import styles from "./FindingTable.module.css";

function FindingTable({
  findings,
  onSort,
  showHost = true,
  showSoftware = true,
}) {
  return (
    <div className={styles.wrapper}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>SEVERITY</th>
            {showHost && <th>SERVER NAME</th>}
            {showSoftware && (
              <th
                className={styles.sortable}
                onClick={() => onSort("softwareName")}
              >
                SOFTWARE
              </th>
            )}
            <th>CVE</th>
            <th className={styles.sortable} onClick={() => onSort("cvssScore")}>
              CVSS
            </th>
            <th>STATUS</th>
            <th
              className={styles.sortable}
              onClick={() => onSort("detectedAt")}
            >
              FUNDET
            </th>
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
                <Link
                  className={styles.cve}
                  to={
                    "/dashboard/vulnerabilities/" +
                    finding.cveId +
                    "?findingId=" +
                    finding.findingId
                  }
                >
                  {finding.cveId}
                </Link>
              </td>
              <td className={styles.score}>{finding.cvssScore}</td>
              <td>
                <Badge label={formatLabel(finding.status)} />
              </td>
              <td>{formatDate(finding.detectedAt)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
export default FindingTable;
