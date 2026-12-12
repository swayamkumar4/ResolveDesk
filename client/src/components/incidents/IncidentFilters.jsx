import { Search, X } from "lucide-react";
import {
  INCIDENT_CATEGORIES,
  INCIDENT_PRIORITIES,
  INCIDENT_STATUSES,
} from "../../constants/incident.constants.js";

const fieldClassName =
  "w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

function IncidentFilters({
  search,
  onSearchChange,
  status,
  onStatusChange,
  priority,
  onPriorityChange,
  category,
  onCategoryChange,
  sort,
  onSortChange,
  onReset,
  hasActiveFilters,
}) {
  return (
    <section
      aria-label="Search and filter incidents"
      className="mb-5 rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5"
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="sm:col-span-2">
          <label
            htmlFor="incident-search"
            className="mb-1.5 block text-sm font-medium text-slate-700"
          >
            Search incidents
          </label>
          <div className="relative">
            <Search
              size={17}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              id="incident-search"
              type="search"
              value={search}
              onChange={(event) => onSearchChange(event.target.value)}
              placeholder="Search title or description"
              className={`${fieldClassName} pl-9 ${search ? "pr-10" : ""}`}
            />
            {search && (
              <button
                type="button"
                onClick={() => onSearchChange("")}
                aria-label="Clear incident search"
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <X size={16} aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        <div>
          <label
            htmlFor="incident-status-filter"
            className="mb-1.5 block text-sm font-medium text-slate-700"
          >
            Status
          </label>
          <select
            id="incident-status-filter"
            value={status}
            onChange={(event) => onStatusChange(event.target.value)}
            className={fieldClassName}
          >
            <option value="">All statuses</option>
            {INCIDENT_STATUSES.map((value) => (
              <option key={value} value={value}>{value}</option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="incident-priority-filter"
            className="mb-1.5 block text-sm font-medium text-slate-700"
          >
            Priority
          </label>
          <select
            id="incident-priority-filter"
            value={priority}
            onChange={(event) => onPriorityChange(event.target.value)}
            className={fieldClassName}
          >
            <option value="">All priorities</option>
            {INCIDENT_PRIORITIES.map((value) => (
              <option key={value} value={value}>{value}</option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="incident-category-filter"
            className="mb-1.5 block text-sm font-medium text-slate-700"
          >
            Category
          </label>
          <select
            id="incident-category-filter"
            value={category}
            onChange={(event) => onCategoryChange(event.target.value)}
            className={fieldClassName}
          >
            <option value="">All categories</option>
            {INCIDENT_CATEGORIES.map((value) => (
              <option key={value} value={value}>{value}</option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="incident-sort"
            className="mb-1.5 block text-sm font-medium text-slate-700"
          >
            Sort by
          </label>
          <select
            id="incident-sort"
            value={sort}
            onChange={(event) => onSortChange(event.target.value)}
            className={fieldClassName}
          >
            <option value="createdAt:desc">Newest first</option>
            <option value="createdAt:asc">Oldest first</option>
            <option value="title:asc">Title A–Z</option>
            <option value="title:desc">Title Z–A</option>
          </select>
        </div>

        <div className="flex items-end sm:col-span-2 lg:col-span-4">
          <button
            type="button"
            onClick={onReset}
            disabled={!hasActiveFilters}
            className="rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Reset Filters
          </button>
        </div>
      </div>
    </section>
  );
}

export default IncidentFilters;
