const priorityStyles = {
  Low: "bg-green-50 text-green-700 ring-green-600/20",
  Medium: "bg-blue-50 text-blue-700 ring-blue-600/20",
  High: "bg-amber-50 text-amber-700 ring-amber-600/20",
  Critical: "bg-red-50 text-red-700 ring-red-600/20",
};

function PriorityBadge({ priority }) {
  const styles =
    priorityStyles[priority] ?? "bg-slate-100 text-slate-700 ring-slate-600/20";

  return (
    <span
      className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${styles}`}
    >
      {priority || "Unknown"}
    </span>
  );
}

export default PriorityBadge;
