
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { AlertCircle, Plus, RefreshCw } from "lucide-react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";

import ConfirmDialog from "../components/common/ConfirmDialog.jsx";
import Pagination from "../components/common/Pagination.jsx";
import IncidentFilters from "../components/incidents/IncidentFilters.jsx";
import IncidentTable from "../components/incidents/IncidentTable.jsx";
import useDebounce from "../hooks/useDebounce.js";

import {
  deleteIncident,
  getIncidents,
} from "../services/incident.service.js";

const DEFAULT_SORT = "createdAt:desc";
const DEFAULT_LIMIT = 10;

const incidentsRequests = new Map();

let requestVersion = 0;

const requestIncidents = (queryKey, params, version) => {
  const requestKey = `${version}:${queryKey}`;

  if (!incidentsRequests.has(requestKey)) {
    const request = getIncidents(params).finally(() => {
      if (incidentsRequests.get(requestKey) === request) {
        incidentsRequests.delete(requestKey);
      }
    });

    incidentsRequests.set(requestKey, request);
  }

  return incidentsRequests.get(requestKey);
};

const getIncidentPage = (response, params) => {
  if (!response?.success || !Array.isArray(response.data)) {
    throw new Error(
      response?.message || "Incident data is unavailable.",
    );
  }

  const { page, limit, total, pages } =
    response.pagination ?? {};

  if (
    !Number.isSafeInteger(page) ||
    page < 1 ||
    !Number.isSafeInteger(limit) ||
    limit < 1 ||
    !Number.isSafeInteger(total) ||
    total < 0 ||
    !Number.isSafeInteger(pages) ||
    pages < 0 ||
    pages !== Math.ceil(total / limit) ||
    page !== params.page ||
    limit !== params.limit ||
    response.data.length > limit
  ) {
    throw new Error(
      "The incident response included invalid pagination data.",
    );
  }

  return {
    incidents: response.data,
    pagination: { page, limit, total, pages },
  };
};

function IncidentsPage() {
  const [incidents, setIncidents] = useState(null);

  const [pagination, setPagination] = useState({
    page: 1,
    limit: DEFAULT_LIMIT,
    total: 0,
    pages: 0,
  });

  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");

  const searchSnapshot = useMemo(
    () => ({ value: searchInput.trim() }),
    [searchInput],
  );

  const debouncedSearch = useDebounce(searchSnapshot, 400);

  const isSearchDebouncing =
    searchInput.trim() !== search;

  const [status, setStatus] = useState("");
  const [priority, setPriority] = useState("");
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState(DEFAULT_SORT);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(DEFAULT_LIMIT);

  const [version, setVersion] = useState(
    () => requestVersion,
  );

  const [loadedQueryKey, setLoadedQueryKey] =
    useState(null);

  const [loadingQueryKey, setLoadingQueryKey] =
    useState(null);

  const [queryError, setQueryError] = useState(null);

  const [selectedIncident, setSelectedIncident] =
    useState(null);

  const [deleteError, setDeleteError] = useState("");

  const [deletingIncidentId, setDeletingIncidentId] =
    useState(null);

  const [needsReconciliation, setNeedsReconciliation] =
    useState(false);

  const isMounted = useRef(false);
  const requestId = useRef(0);
  const deleteInProgress = useRef(false);
  const refreshInProgress = useRef(false);
  const postDeleteRefresh = useRef(false);
  const incidentsHeadingRef = useRef(null);

  const [sortBy, sortOrder] = sort.split(":");

  const params = useMemo(() => {
    const query = {
      sortBy,
      sortOrder,
      page,
      limit,
    };

    if (search) query.search = search;
    if (status) query.status = status;
    if (priority) query.priority = priority;
    if (category) query.category = category;

    return query;
  }, [
    search,
    status,
    priority,
    category,
    sortBy,
    sortOrder,
    page,
    limit,
  ]);

  const queryKey = JSON.stringify(params);

  const hasFilterCriteria =
    Boolean(searchInput.trim()) ||
    Boolean(status) ||
    Boolean(priority) ||
    Boolean(category);

  const hasNonDefaultQuery =
    hasFilterCriteria ||
    sort !== DEFAULT_SORT ||
    page !== 1 ||
    limit !== DEFAULT_LIMIT;

  const latestQueryRef = useRef(null);

  latestQueryRef.current = {
    queryKey,
    params,
    pagination,
    loadedQueryKey,
    isSearchDebouncing,
  };

  const finishPostDeleteRefresh = () => {
    if (!postDeleteRefresh.current) return;

    postDeleteRefresh.current = false;
    deleteInProgress.current = false;

    if (isMounted.current) {
      setDeletingIncidentId(null);
    }
  };

  useEffect(() => {
    isMounted.current = true;

    return () => {
      isMounted.current = false;
      requestId.current += 1;
      refreshInProgress.current = false;
      postDeleteRefresh.current = false;
      deleteInProgress.current = false;
    };
  }, []);

  useEffect(() => {
    if (!searchInput.trim()) return;

    if (debouncedSearch !== searchSnapshot) return;

    if (debouncedSearch.value !== search) {
      setSearch(debouncedSearch.value);
      setPage(1);
    }
  }, [
    debouncedSearch,
    searchSnapshot,
    searchInput,
    search,
  ]);

  useEffect(() => {
    if (isSearchDebouncing) return;

    const currentRequestId = ++requestId.current;

    let active = true;

    setLoadingQueryKey(queryKey);
    setQueryError(null);

    const isCurrent = () =>
      active &&
      isMounted.current &&
      requestId.current === currentRequestId;

    const loadIncidents = async () => {
      let redirectedToValidPage = false;

      try {
        const response = await requestIncidents(
          queryKey,
          params,
          version,
        );

        if (!isCurrent()) return;

        const result = getIncidentPage(response, params);

        const lastValidPage = Math.max(
          1,
          result.pagination.pages,
        );

        if (result.pagination.page > lastValidPage) {
          redirectedToValidPage = true;

          setIncidents(null);
          setLoadedQueryKey(null);
          setPage(lastValidPage);

          return;
        }

        setIncidents(result.incidents);
        setPagination(result.pagination);
        setLoadedQueryKey(queryKey);
        setNeedsReconciliation(false);
        setQueryError(null);
      } catch (error) {
        if (!isCurrent()) return;

        const message =
          error.userMessage ||
          error.message ||
          "Unable to load incidents.";

        const hasMatchingResults =
          latestQueryRef.current.loadedQueryKey ===
          queryKey;

        setQueryError({
          key: queryKey,
          stale: hasMatchingResults,
          message: postDeleteRefresh.current
            ? `Incident deleted successfully, but refreshing the list failed. ${message}`
            : hasMatchingResults
              ? `Refreshing failed. The displayed incident data may be outdated. ${message}`
              : message,
        });
      } finally {
        if (isCurrent() && !redirectedToValidPage) {
          setLoadingQueryKey(null);
          refreshInProgress.current = false;

          finishPostDeleteRefresh();
        }
      }
    };

    loadIncidents();

    return () => {
      active = false;
    };
  }, [
    queryKey,
    params,
    version,
    isSearchDebouncing,
  ]);

  const refreshIncidents = useCallback(() => {
    if (
      refreshInProgress.current ||
      deleteInProgress.current ||
      !isMounted.current
    ) {
      return;
    }

    refreshInProgress.current = true;

    requestId.current += 1;

    setQueryError(null);
    setLoadingQueryKey(queryKey);
    setVersion(++requestVersion);
  }, [queryKey]);

  const resetFilters = () => {
    if (deleteInProgress.current) return;

    setSearchInput("");
    setSearch("");
    setStatus("");
    setPriority("");
    setCategory("");
    setSort(DEFAULT_SORT);
    setPage(1);
    setLimit(DEFAULT_LIMIT);
  };

  const handleSearchChange = (value) => {
    if (deleteInProgress.current) return;

    setSearchInput(value);

    if (!value.trim()) {
      setSearch("");
      setPage(1);
    }
  };

  const handleDeleteIncident = (incident) => {
    if (
      deleteInProgress.current ||
      refreshInProgress.current ||
      isSearchDebouncing ||
      loadingQueryKey === queryKey ||
      loadedQueryKey !== queryKey
    ) {
      return;
    }

    setDeleteError("");
    setSelectedIncident(incident);
  };

  const cancelDelete = () => {
    if (deleteInProgress.current) return;

    setSelectedIncident(null);
    setDeleteError("");
  };

  const confirmDelete = async () => {
    if (
      deleteInProgress.current ||
      !selectedIncident ||
      !isMounted.current
    ) {
      return;
    }

    const incidentToDelete = selectedIncident;

    const originalQueryKey =
      latestQueryRef.current.queryKey;

    deleteInProgress.current = true;

    setDeletingIncidentId(incidentToDelete._id);
    setDeleteError("");

    let synchronizationStarted = false;

    try {
      const response = await deleteIncident(
        incidentToDelete._id,
      );

      if (!response?.success) {
        throw new Error(
          response?.message ||
            "Incident could not be deleted.",
        );
      }

      // Prevent subsequent requests from reusing
      // any pre-deletion response.
      incidentsRequests.clear();

      const nextVersion = ++requestVersion;

      if (!isMounted.current) return;

      requestId.current += 1;

      const latest = latestQueryRef.current;

      const sameQuery =
        latest.queryKey === originalQueryKey &&
        latest.loadedQueryKey === originalQueryKey &&
        !latest.isSearchDebouncing;

      if (sameQuery) {
        const totalAfterDelete = Math.max(
          0,
          latest.pagination.total - 1,
        );

        const pagesAfterDelete = Math.ceil(
          totalAfterDelete / latest.params.limit,
        );

        const lastValidPage = Math.max(
          1,
          pagesAfterDelete,
        );

        if (latest.params.page > lastValidPage) {
          // Never display old-page rows as results
          // belonging to the replacement page.
          setIncidents(null);
          setLoadedQueryKey(null);
          setPage(lastValidPage);
        } else {
          setIncidents((current) =>
            current?.filter(
              (incident) =>
                incident._id !== incidentToDelete._id,
            ) ?? current,
          );

          setPagination({
            ...latest.pagination,
            total: totalAfterDelete,
            pages: pagesAfterDelete,
          });

          // Hide pagination until server metadata
          // and the displayed rows agree again.
          setNeedsReconciliation(true);
        }
      } else {
        // Do not decrement totals belonging to
        // an unrelated filtered result set.
        setIncidents(null);
        setLoadedQueryKey(null);
        setNeedsReconciliation(true);
      }

      setSelectedIncident(null);
      setDeleteError("");
      setQueryError(null);

      toast.success("Incident deleted successfully.");

      postDeleteRefresh.current = true;
      refreshInProgress.current = true;
      synchronizationStarted = true;

      setVersion(nextVersion);
    } catch (error) {
      if (isMounted.current) {
        const message =
          error.userMessage ||
          error.message ||
          "Unable to delete the incident. Please try again.";

        setDeleteError(message);
        toast.error(message);
      }
    } finally {
      if (!synchronizationStarted) {
        deleteInProgress.current = false;

        if (isMounted.current) {
          setDeletingIncidentId(null);
        }
      }
    }
  };

  const currentQueryError =
    !isSearchDebouncing &&
    queryError?.key === queryKey
      ? queryError.message
      : "";

  const isLoadingCurrentQuery =
    isSearchDebouncing ||
    loadingQueryKey === queryKey ||
    (loadedQueryKey !== queryKey && !currentQueryError);

  const hasCurrentResults =
    loadedQueryKey === queryKey &&
    incidents !== null &&
    !isSearchDebouncing;

  const showStaleResults =
    hasCurrentResults &&
    queryError?.key === queryKey &&
    queryError.stale;

  const isRefreshingCurrentResults =
    isLoadingCurrentQuery && hasCurrentResults;

  const isDeleting = Boolean(deletingIncidentId);

  return (
    <div className="mx-auto w-full max-w-7xl">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <PageHeading headingRef={incidentsHeadingRef} />

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={refreshIncidents}
            disabled={
              isLoadingCurrentQuery ||
              refreshInProgress.current ||
              isDeleting
            }
            aria-label="Refresh incidents"
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <RefreshCw
              size={16}
              className={
                isRefreshingCurrentResults
                  ? "animate-spin"
                  : ""
              }
              aria-hidden="true"
            />

            {isRefreshingCurrentResults
              ? "Refreshing…"
              : "Refresh"}
          </button>

          <Link
            to="/incidents/new"
            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-3.5 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-blue-700"
          >
            <Plus size={17} aria-hidden="true" />
            New Incident
          </Link>
        </div>
      </div>

      <fieldset
        disabled={isDeleting}
        className="min-w-0 border-0 p-0"
      >
        <IncidentFilters
          search={searchInput}
          onSearchChange={handleSearchChange}
          status={status}
          onStatusChange={(value) => {
            setStatus(value);
            setPage(1);
          }}
          priority={priority}
          onPriorityChange={(value) => {
            setPriority(value);
            setPage(1);
          }}
          category={category}
          onCategoryChange={(value) => {
            setCategory(value);
            setPage(1);
          }}
          sort={sort}
          onSortChange={(value) => {
            setSort(value);
            setPage(1);
          }}
          onReset={resetFilters}
          hasActiveFilters={hasNonDefaultQuery}
        />
      </fieldset>

      {currentQueryError && (
        <section
          className={`mb-5 rounded-xl border p-5 shadow-sm ${
            showStaleResults
              ? "border-amber-200 bg-amber-50"
              : "border-red-200 bg-white"
          }`}
          role="alert"
        >
          <div className="flex items-start gap-3">
            <AlertCircle
              className={`mt-0.5 shrink-0 ${
                showStaleResults
                  ? "text-amber-600"
                  : "text-red-600"
              }`}
              size={20}
              aria-hidden="true"
            />

            <div>
              <h3 className="font-semibold text-slate-900">
                {showStaleResults
                  ? "Could not refresh incidents"
                  : "Could not load incidents"}
              </h3>

              <p className="mt-1 text-sm text-slate-600">
                {currentQueryError}
              </p>

              <button
                type="button"
                onClick={refreshIncidents}
                disabled={isDeleting}
                className="mt-3 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
              >
                Retry this query
              </button>
            </div>
          </div>
        </section>
      )}

      <section
        className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"
        aria-busy={isLoadingCurrentQuery}
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 px-5 py-4 sm:px-6">
          <div>
            <h3 className="font-semibold text-slate-900">
              Incident List
            </h3>

            {hasCurrentResults && (
              <p className="mt-1 text-sm text-slate-500">
                {needsReconciliation
                  ? `${incidents.length} displayed incident${
                      incidents.length === 1 ? "" : "s"
                    }`
                  : `${pagination.total} incident${
                      pagination.total === 1 ? "" : "s"
                    }`}

                {isRefreshingCurrentResults &&
                  " · Refreshing current results"}

                {showStaleResults &&
                  " · Data may be outdated"}
              </p>
            )}
          </div>
        </div>

        {currentQueryError && !showStaleResults ? null : (
          <>
            {isLoadingCurrentQuery &&
            !hasCurrentResults ? (
              <div
                className="flex min-h-52 items-center justify-center px-4 text-sm text-slate-600"
                aria-live="polite"
              >
                <RefreshCw
                  className="mr-3 shrink-0 animate-spin text-blue-600"
                  size={18}
                  aria-hidden="true"
                />

                Loading results for the current search
                and filters…
              </div>
            ) : hasCurrentResults ? (
              <>
                {incidents.length === 0 ? (
                  <div className="px-5 py-10 text-center sm:px-6">
                    <h3 className="font-semibold text-slate-900">
                      {needsReconciliation
                        ? "No remaining incidents on this page"
                        : hasFilterCriteria
                          ? "No incidents match these filters"
                          : "No incidents yet"}
                    </h3>

                    <p className="mt-1 text-sm text-slate-500">
                      {needsReconciliation
                        ? "Refresh the list to confirm the latest results."
                        : hasFilterCriteria
                          ? "Try changing your search or filters."
                          : "Create an incident to start tracking IT issues."}
                    </p>

                    {hasFilterCriteria &&
                      !needsReconciliation && (
                        <button
                          type="button"
                          onClick={resetFilters}
                          disabled={isDeleting}
                          className="mt-4 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50"
                        >
                          Reset Filters
                        </button>
                      )}

                    {!hasFilterCriteria &&
                      !needsReconciliation && (
                        <Link
                          to="/incidents/new"
                          className="mt-5 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700"
                        >
                          <Plus
                            size={17}
                            aria-hidden="true"
                          />
                          New Incident
                        </Link>
                      )}
                  </div>
                ) : (
                  <IncidentTable
                    incidents={incidents}
                    onDelete={handleDeleteIncident}
                    deletingIncidentId={
                      deletingIncidentId ??
                      (isLoadingCurrentQuery ||
                      needsReconciliation
                        ? "loading"
                        : null)
                    }
                  />
                )}

                {!needsReconciliation && (
                  <fieldset
                    disabled={isDeleting}
                    className="min-w-0 border-0 p-0"
                  >
                    <Pagination
                      pagination={pagination}
                      onPageChange={(nextPage) => {
                        if (
                          nextPage >= 1 &&
                          nextPage <= pagination.pages
                        ) {
                          setPage(nextPage);
                        }
                      }}
                      onPageSizeChange={(nextLimit) => {
                        setLimit(nextLimit);
                        setPage(1);
                      }}
                    />
                  </fieldset>
                )}
              </>
            ) : null}
          </>
        )}
      </section>

      <ConfirmDialog
        isOpen={Boolean(selectedIncident)}
        title="Delete Incident?"
        description={`Are you sure you want to delete ${
          selectedIncident?.title ?? "this incident"
        }? This action cannot be undone.`}
        confirmLabel="Delete Incident"
        loadingLabel="Deleting Incident…"
        onCancel={cancelDelete}
        onConfirm={confirmDelete}
        isPending={isDeleting}
        errorMessage={deleteError}
        fallbackFocusRef={incidentsHeadingRef}
      />
    </div>
  );
}

function PageHeading({ headingRef }) {
  return (
    <div>
      <h2
        ref={headingRef}
        tabIndex={-1}
        className="text-2xl font-semibold tracking-tight text-slate-900"
      >
        Incidents
      </h2>

      <p className="mt-1 text-sm text-slate-500">
        View and manage your IT incidents.
      </p>
    </div>
  );
}

export default IncidentsPage;
