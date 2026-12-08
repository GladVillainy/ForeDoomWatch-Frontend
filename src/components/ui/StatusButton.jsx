function StatusButton({ onSelect }) {
  return (
    <div>
      <button onClick={() => onSelect("ALLE")}>Alle</button>
      <button onClick={() => onSelect("OPEN")}>Open</button>
      <button onClick={() => onSelect("IN_PROGRESS")}>In Progress</button>
      <button onClick={() => onSelect("RESOLVED")}>Resolved</button>
    </div>
  );
}

export default StatusButton;