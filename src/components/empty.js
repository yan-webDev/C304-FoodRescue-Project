// Shared component - set up by Yan
// EmptyState: message shown when a list has nothing to show.
// Example: "No donations match your search."

function EmptyState({ title, message, children }) {
  return (
    <div className="empty-state">
      <h3>{title}</h3>
      <p>{message}</p>
      {children}
    </div>
  );
}

export default EmptyState;