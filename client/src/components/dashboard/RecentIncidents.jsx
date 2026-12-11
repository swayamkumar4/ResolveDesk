import { Link } from "react-router-dom";

const priorityStyles = {
  Low: "bg-green-50 text-green-700 ring-green-600/20",
  Medium: "bg-blue-50 text-blue-700 ring-blue-600/20",
  High: "bg-amber-50 text-amber-700 ring-amber-600/20",
  Critical: "bg-red-50 text-red-700 ring-red-600/20",
};

const statusStyles = {
  Open: "bg-orange-50 text-orange-700 ring-orange-600/20",
  "In Progress": "bg-amber-50 text-amber-700 ring-amber-600/20",
  Resolved: "bg-green-50 text-green-700 ring-green-600/20",
};

const formatDate = (dateValue) => {
  const date = new Date(dateValue);
  if (Number.isNaN(date.getTime())) return "—";
  return new Intl.DateTimeFormat(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
};

const badgeClass = (styles, value) =>
  `inline-flex whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${
    styles[value] ?? "bg-slate-100 text-slate-700 ring-slate-600/20"
  }`;

function RecentIncidents({ incidents = [] }) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-5 py-4 sm:px-6">
        <div>
          <h3 className="font-semibold text-slate-900">Recent Incidents</h3>
          <p className="mt-1 text-sm text-slate-500">
            Latest reported IT incidents
          </p>
        </div>
        <Link
          to="/incidents"
          className="text-sm font-medium text-blue-600 transition hover:text-blue-700"
        >
          View All Incidents
        </Link>
      </div>

      {incidents.length === 0 ? (
        <p className="px-5 py-10 text-center text-sm text-slate-500 sm:px-6">
          No incidents have been reported yet.
        </p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px] divide-y divide-slate-200 text-left">
            <thead className="bg-slate-50">
              <tr className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                <th scope="col" className="px-5 py-3 sm:px-6">Title</th>
                <th scope="col" className="px-5 py-3">Category</th>
                <th scope="col" className="px-5 py-3">Priority</th>
                <th scope="col" className="px-5 py-3">Status</th>
                <th scope="col" className="px-5 py-3 sm:px-6">Created At</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {incidents.map((incident) => (
                <tr key={incident._id} className="text-sm text-slate-600">
                  <td className="max-w-xs truncate px-5 py-4 font-medium text-slate-900 sm:px-6">
                    {incident.title}
                  </td>
                  <td className="whitespace-nowrap px-5 py-4">
                    {incident.category}
                  </td>
                  <td className="px-5 py-4">
                    <span className={badgeClass(priorityStyles, incident.priority)}>
                      {incident.priority}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <span className={badgeClass(statusStyles, incident.status)}>
                      {incident.status}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-5 py-4 sm:px-6">
                    {formatDate(incident.createdAt)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default RecentIncidents;
