export function parseCvssVector(vector) {
  if (!vector) {
    return [];
  }

  const impact = { N: "None", L: "Low", H: "High" };
  const cvssMetrics = [
    {
      key: "AV",
      label: "Attack vector",
      options: { N: "Network", A: "Adjacent", L: "Local", P: "Physical" },
    },
    { key: "AC", label: "Attack complexity", options: { L: "Low", H: "High" } },
    { key: "PR", label: "Privileges required", options: impact },
    {
      key: "UI",
      label: "User interaction",
      options: { N: "None", R: "Required" },
    },
    { key: "S", label: "Scope", options: { U: "Unchanged", C: "Changed" } },
    { key: "C", label: "Confidentiality", options: impact },
    { key: "I", label: "Integrity", options: impact },
    { key: "A", label: "Availability", options: impact },
  ];

  let vectorSplit = vector.split("/");

  if (vectorSplit[0].startsWith("CVSS:")) {
    vectorSplit = vectorSplit.slice(1);
  }

  const result = vectorSplit.map((part) => {
    const [key, letter] = part.split(":");
    const metric = cvssMetrics.find((m) => m.key === key);
    if (!metric) {
      return null;
    }
    return { label: metric.label, value: metric.options[letter] };
  });

  return result;
}
