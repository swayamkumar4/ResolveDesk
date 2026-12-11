import { Link } from "react-router-dom";
import { Pencil, Trash2 } from "lucide-react";
import PriorityBadge from "../common/PriorityBadge.jsx";
import StatusBadge from "../common/StatusBadge.jsx";

const formatDate = (dateValue) => {
  const date = new Date(dateValue);
  if (Number.isNaN(date.getTime())) return "—";
  return new Intl.DateTimeFormat(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
};

function IncidentTable({
  incidents = [],
  onDelete,
  deletingIncidentId = null,
}) {
  if (incidents.length === 0) {
    return (
      <div className="px-5 py-12 text-center sm:px-6">
        <h3 className="font-semibold text-slate-900">No incidents to show</h3>
        <p className="mt-1 text-sm text-slate-500">
          Incident records on this page will appear here.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[850px] divide-y divide-slate-200 text-left">
        <thead className="bg-slate-50">
          <tr className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            <th scope="col" className="w-[30%] min-w-[240px] px-5 py-3 sm:px-6">
              Title
            </th>
            <th scope="col" className="px-5 py-3">Category</th>
            <th scope="col" className="px-5 py-3">Priority</th>
            <th scope="col" className="px-5 py-3">Status</th>
            <th scope="col" className="px-5 py-3">Created At</th>
            <th scope="col" className="px-5 py-3 sm:px-6">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {incidents.map((incident) => (
            <tr key={incident._id} className="text-sm text-slate-600">
              <td
                className="w-[30%] min-w-[240px] whitespace-normal break-words px-5 py-4 font-medium text-slate-900 sm:px-6"
                title={incident.title}
              >
                {incident.title}
              </td>
              <td className="whitespace-nowrap px-5 py-4">
                {incident.category}
              </td>
              <td className="px-5 py-4">
                <PriorityBadge priority={incident.priority} />
              </td>
              <td className="px-5 py-4">
                <StatusBadge status={incident.status} />
              </td>
              <td className="whitespace-nowrap px-5 py-4">
                {formatDate(incident.createdAt)}
              </td>
              <td className="px-5 py-4 sm:px-6">
                <div className="flex items-center gap-1">
                  <Link
                    to={`/incidents/${encodeURIComponent(incident._id)}/edit`}
                    aria-label={`Edit incident ${incident.title}`}
                    title="Edit incident"
                    className="rounded-md p-2 text-slate-500 transition hover:bg-blue-50 hover:text-blue-600"
                  >
                    <Pencil size={16} aria-hidden="true" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => onDelete?.(incident)}
                    disabled={Boolean(deletingIncidentId)}
                    aria-label={`Delete incident ${incident.title}`}
                    title="Delete incident"
                    className="rounded-md p-2 text-slate-500 transition hover:bg-red-50 hover:text-red-600 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-1 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <Trash2 size={16} aria-hidden="true" />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default IncidentTable;
