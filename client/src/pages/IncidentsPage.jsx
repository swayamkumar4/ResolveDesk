import { useCallback, useEffect, useRef, useState } from "react";
import { AlertCircle, Plus, RefreshCw } from "lucide-react";
import { Link } from "react-router-dom";
import IncidentTable from "../components/incidents/IncidentTable.jsx";
import { getIncidents } from "../services/incident.service.js";

let incidentsRequest;

const requestIncidents = () => {
  if (!incidentsRequest) {
    incidentsRequest = getIncidents().finally(() => {
      incidentsRequest = undefined;
    });
  }
  return incidentsRequest;
};

const getIncidentPage = (response) => {
  if (!response?.success || !Array.isArray(response.data)) {
    throw new Error(response?.message || "Incident data is unavailable.");
  }

  const total = response.pagination?.total;
  if (!Number.isSafeInteger(total) || total < 0) {
    throw new Error("The incident response did not include a valid total count.");
  }

  return { incidents: response.data, total };
};

function IncidentsPage() {
  const [incidents, setIncidents] = useState(null);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const refreshInProgress = useRef(false);
  const isMounted = useRef(false);
  const requestId = useRef(0);

  useEffect(() => {
    isMounted.current = true;
    const currentRequestId = ++requestId.current;

    const loadIncidents = async () => {
      try {
        const page = getIncidentPage(await requestIncidents());
        if (isMounted.current && requestId.current === currentRequestId) {
          setIncidents(page.incidents);
          setTotal(page.total);
          setErrorMessage("");
        }
      } catch (error) {
        if (isMounted.current && requestId.current === currentRequestId) {
          setErrorMessage(
            error.userMessage || error.message || "Unable to load incidents.",
          );
        }
      } finally {
        if (isMounted.current && requestId.current === currentRequestId) {
          setLoading(false);
        }
      }
    };

    loadIncidents();
    return () => {
      isMounted.current = false;
      requestId.current += 1;
    };
  }, []);

  const refreshIncidents = useCallback(async () => {
    if (refreshInProgress.current || !isMounted.current) return;

    refreshInProgress.current = true;
    const currentRequestId = ++requestId.current;
    const hadLoadedIncidents = incidents !== null;
    setRefreshing(true);
    setErrorMessage("");

    try {
      const page = getIncidentPage(await requestIncidents());
      if (isMounted.current && requestId.current === currentRequestId) {
        setIncidents(page.incidents);
        setTotal(page.total);
        setErrorMessage("");
      }
    } catch (error) {
      if (isMounted.current && requestId.current === currentRequestId) {
        const message =
          error.userMessage || error.message || "Unable to load incidents.";
        setErrorMessage(
          hadLoadedIncidents
            ? `Refreshing failed. The displayed incident data may be outdated. ${message}`
            : message,
        );
      }
    } finally {
      refreshInProgress.current = false;
      if (isMounted.current && requestId.current === currentRequestId) {
        setRefreshing(false);
        setLoading(false);
      }
    }
  }, [incidents]);

  if (!incidents && (loading || refreshing)) {
    return (
      <div className="mx-auto w-full max-w-7xl" aria-live="polite">
        <PageHeading />
        <div className="mt-8 flex min-h-56 items-center justify-center rounded-xl border border-slate-200 bg-white text-sm text-slate-600">
          <RefreshCw
            className="mr-3 animate-spin text-blue-600"
            size={18}
            aria-hidden="true"
          />
          {refreshing ? "Retrying incidents…" : "Loading incidents…"}
        </div>
      </div>
    );
  }

  if (!incidents && errorMessage) {
    return (
      <div className="mx-auto w-full max-w-7xl">
        <PageHeading />
        <section
          className="mt-6 rounded-xl border border-red-200 bg-white p-6 shadow-sm sm:p-8"
          role="alert"
        >
          <div className="flex items-start gap-3">
            <AlertCircle
              className="mt-0.5 shrink-0 text-red-600"
              size={20}
              aria-hidden="true"
            />
            <div>
              <h3 className="font-semibold text-slate-900">
                Could not load incidents
              </h3>
              <p className="mt-1 text-sm text-slate-600">{errorMessage}</p>
              <button
                type="button"
                onClick={refreshIncidents}
                disabled={refreshing}
                className="mt-4 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <RefreshCw
                  size={16}
                  className={refreshing ? "animate-spin" : ""}
                  aria-hidden="true"
                />
                {refreshing ? "Retrying…" : "Retry"}
              </button>
            </div>
          </div>
        </section>
      </div>
    );
  }

  const displayedCount = incidents.length;
  const countSummary = `Showing ${displayedCount} of ${total} incidents`;

  return (
    <div className="mx-auto w-full max-w-7xl">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <PageHeading />
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={refreshIncidents}
            disabled={refreshing}
            aria-label="Refresh incidents"
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <RefreshCw
              size={16}
              className={refreshing ? "animate-spin" : ""}
              aria-hidden="true"
            />
            {refreshing ? "Refreshing…" : "Refresh"}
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

      {errorMessage && (
        <div
          className="mb-5 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900"
          role="alert"
        >
          <AlertCircle
            className="mt-0.5 shrink-0 text-amber-700"
            size={18}
            aria-hidden="true"
          />
          <div className="flex-1">
            <p className="font-medium">{errorMessage}</p>
            <button
              type="button"
              onClick={refreshIncidents}
              disabled={refreshing}
              className="mt-2 font-semibold text-amber-900 underline decoration-amber-500 underline-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {refreshing ? "Refreshing…" : "Try refreshing again"}
            </button>
          </div>
        </div>
      )}

      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 px-5 py-4 sm:px-6">
          <div>
            <h3 className="font-semibold text-slate-900">Incident List</h3>
            <p className="mt-1 text-sm text-slate-500">
              {countSummary}
              {refreshing && " · Refreshing"}
            </p>
          </div>
          {total > displayedCount && (
            <p className="text-xs text-slate-500">
              Showing the current page; more incidents are available.
            </p>
          )}
        </div>
        {incidents.length === 0 ? (
          <div className="px-5 py-12 text-center sm:px-6">
            <h3 className="font-semibold text-slate-900">No incidents yet</h3>
            <p className="mt-1 text-sm text-slate-500">
              Create an incident to start tracking IT issues.
            </p>
            <Link
              to="/incidents/new"
              className="mt-5 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700"
            >
              <Plus size={17} aria-hidden="true" />
              New Incident
            </Link>
          </div>
        ) : (
          <IncidentTable incidents={incidents} />
        )}
      </section>
    </div>
  );
}

function PageHeading() {
  return (
    <div>
      <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
        Incidents
      </h2>
      <p className="mt-1 text-sm text-slate-500">
        View and manage your IT incidents.
      </p>
    </div>
  );
}

export default IncidentsPage;
