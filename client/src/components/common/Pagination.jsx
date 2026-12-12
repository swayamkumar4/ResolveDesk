import { ChevronLeft, ChevronRight } from "lucide-react";

const getPageItems = (pages, currentPage) => {
  if (pages <= 7) {
    return Array.from({ length: pages }, (_, index) => index + 1);
  }

  const visible = [...new Set([1, currentPage - 1, currentPage, currentPage + 1, pages])]
    .filter((page) => page >= 1 && page <= pages)
    .sort((left, right) => left - right);

  return visible.reduce((items, page, index) => {
    if (index > 0 && page - visible[index - 1] > 1) items.push("ellipsis");
    items.push(page);
    return items;
  }, []);
};

function Pagination({ pagination, onPageChange, onPageSizeChange }) {
  const { page, limit, total, pages } = pagination;
  const start = total === 0 ? 0 : (page - 1) * limit + 1;
  const end = total === 0 ? 0 : Math.min(page * limit, total);
  const pageItems = getPageItems(pages, page);

  return (
    <nav
      aria-label="Incident results pagination"
      className="flex flex-col gap-4 border-t border-slate-200 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6"
    >
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-slate-600">
        <p aria-live="polite">
          Showing {start}–{end} of {total} incidents
        </p>
        <label className="flex items-center gap-2">
          <span>Per page</span>
          <select
            value={limit}
            onChange={(event) => onPageSizeChange(Number(event.target.value))}
            aria-label="Incidents per page"
            className="rounded-md border border-slate-300 bg-white px-2 py-1.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          >
            {[5, 10, 20, 50].map((size) => (
              <option key={size} value={size}>{size}</option>
            ))}
          </select>
        </label>
      </div>

      <div className="flex flex-wrap items-center gap-1">
        <button
          type="button"
          onClick={() => onPageChange(page - 1)}
          disabled={page <= 1 || pages === 0}
          aria-label="Previous page"
          className="inline-flex size-9 items-center justify-center rounded-md border border-slate-300 text-slate-600 transition hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ChevronLeft size={17} aria-hidden="true" />
        </button>

        {pageItems.map((item, index) =>
          item === "ellipsis" ? (
            <span
              key={`ellipsis-${index}`}
              className="px-1.5 text-sm text-slate-500"
              aria-hidden="true"
            >
              …
            </span>
          ) : (
            <button
              key={item}
              type="button"
              onClick={() => onPageChange(item)}
              aria-label={`Page ${item}`}
              aria-current={page === item ? "page" : undefined}
              className={`inline-flex size-9 items-center justify-center rounded-md border text-sm font-medium transition focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                page === item
                  ? "border-blue-600 bg-blue-600 text-white"
                  : "border-slate-300 text-slate-700 hover:bg-slate-50"
              }`}
            >
              {item}
            </button>
          ),
        )}

        <button
          type="button"
          onClick={() => onPageChange(page + 1)}
          disabled={pages === 0 || page >= pages}
          aria-label="Next page"
          className="inline-flex size-9 items-center justify-center rounded-md border border-slate-300 text-slate-600 transition hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ChevronRight size={17} aria-hidden="true" />
        </button>
      </div>
    </nav>
  );
}

export default Pagination;
