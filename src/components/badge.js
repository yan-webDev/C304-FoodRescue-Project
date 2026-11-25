// Shared component - set up by Yan
// StatusBadge: coloured label for statuses.
// Green = good (Approved), Red = urgent (expires soon), Grey = everything else.

// type: "urgent" (red), "good" (green) or "neutral" (grey)
function StatusBadge({ text, type }) {
  return <span className={`badge badge-${type}`}>{text}</span>;
}

export default StatusBadge;