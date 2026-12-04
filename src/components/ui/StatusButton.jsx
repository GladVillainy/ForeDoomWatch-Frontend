import {formatLabel} from "../../util/format";
function StatusButton({ onSelect }) {
  const options = ["ALLE", "OPEN", "IN_PROGRESS", "RESOLVED"];

  return (
    <div>
      {options.map((option) => (
        <button key={option} onClick={() => onSelect(option)}>
          {formatLabel(option)}
        </button>
      ))}
    </div>
  );
}

export default StatusButton;
