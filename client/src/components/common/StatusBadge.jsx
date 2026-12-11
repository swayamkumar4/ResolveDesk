const statusStyles = {
  Open: "bg-orange-50 text-orange-700 ring-orange-600/20",
  "In Progress": "bg-amber-50 text-amber-700 ring-amber-600/20",
  Resolved: "bg-green-50 text-green-700 ring-green-600/20",
};

function StatusBadge({ status }) {
  const styles =
    statusStyles[status] ?? "bg-slate-100 text-slate-700 ring-slate-600/20";

  return (
    <span
      className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${styles}`}
    >
      {status || "Unknown"}
    </span>
  );
}

export default StatusBadge;
