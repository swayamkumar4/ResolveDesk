import { useCallback, useEffect, useRef, useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  CircleDot,
  Clock3,
  RefreshCw,
  Ticket,
} from "lucide-react";
import CategoryChart from "../components/dashboard/CategoryChart.jsx";
import PriorityChart from "../components/dashboard/PriorityChart.jsx";
import RecentIncidents from "../components/dashboard/RecentIncidents.jsx";
import StatCard from "../components/dashboard/StatCard.jsx";
import { getDashboardStats } from "../services/dashboard.service.js";

let dashboardStatsRequest;

const requestDashboardStats = () => {
  if (!dashboardStatsRequest) {
    dashboardStatsRequest = getDashboardStats().finally(() => {
      dashboardStatsRequest = undefined;
    });
  }
  return dashboardStatsRequest;
};

const getStatsFromResponse = (response) => {
  if (!response?.success || !response.data) {
    throw new Error(response?.message || "Dashboard statistics are unavailable.");
  }
  return response.data;
};

function DashboardPage() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const refreshInProgress = useRef(false);
  const isMounted = useRef(false);
  const requestId = useRef(0);

  useEffect(() => {
    isMounted.current = true;
    const currentRequestId = ++requestId.current;

    const loadStats = async () => {
      try {
        const response = await requestDashboardStats();
        const dashboardStats = getStatsFromResponse(response);
        if (
          isMounted.current &&
          requestId.current === currentRequestId
        ) {
          setStats(dashboardStats);
          setErrorMessage("");
        }
      } catch (error) {
        if (
          isMounted.current &&
          requestId.current === currentRequestId
        ) {
          setErrorMessage(
            error.userMessage || error.message || "Unable to load dashboard statistics.",
          );
        }
      } finally {
        if (
          isMounted.current &&
          requestId.current === currentRequestId
        ) {
          setLoading(false);
        }
      }
    };

    loadStats();
    return () => {
      isMounted.current = false;
      requestId.current += 1;
    };
  }, []);

  const refreshStats = useCallback(async () => {
    if (refreshInProgress.current || !isMounted.current) return;

    refreshInProgress.current = true;
    const currentRequestId = ++requestId.current;
    const hadLoadedStats = stats !== null;
    setRefreshing(true);
    setErrorMessage("");

    try {
      const response = await requestDashboardStats();
      const dashboardStats = getStatsFromResponse(response);
      if (
        isMounted.current &&
        requestId.current === currentRequestId
      ) {
        setStats(dashboardStats);
        setErrorMessage("");
      }
    } catch (error) {
      if (
        isMounted.current &&
        requestId.current === currentRequestId
      ) {
        const message =
          error.userMessage ||
          error.message ||
          "Unable to load dashboard statistics.";
        setErrorMessage(
          hadLoadedStats
            ? `Refreshing failed. The displayed statistics may be outdated. ${message}`
            : message,
        );
      }
    } finally {
      refreshInProgress.current = false;
      if (
        isMounted.current &&
        requestId.current === currentRequestId
      ) {
        setRefreshing(false);
        setLoading(false);
      }
    }
  }, [stats]);

  if (!stats && (loading || refreshing)) {
    return (
      <div className="mx-auto w-full max-w-7xl" aria-live="polite">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
          Dashboard
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Monitor and manage your IT incidents.
        </p>
        <div className="mt-8 flex min-h-56 items-center justify-center rounded-xl border border-slate-200 bg-white text-sm text-slate-600">
          <RefreshCw
            className="mr-3 animate-spin text-blue-600"
            size={18}
            aria-hidden="true"
          />
          {refreshing ? "Retrying dashboard statistics…" : "Loading dashboard statistics…"}
        </div>
      </div>
    );
  }

  if (!stats && errorMessage) {
    return (
      <div className="mx-auto w-full max-w-7xl">
        <div className="mb-6">
          <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
            Dashboard
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Monitor and manage your IT incidents.
          </p>
        </div>
        <section
          className="rounded-xl border border-red-200 bg-white p-6 shadow-sm sm:p-8"
          role="alert"
        >
          <div className="flex items-start gap-3">
            <AlertCircle className="mt-0.5 shrink-0 text-red-600" size={20} aria-hidden="true" />
            <div>
              <h3 className="font-semibold text-slate-900">
                Could not load dashboard statistics
              </h3>
              <p className="mt-1 text-sm text-slate-600">{errorMessage}</p>
              <button
                type="button"
                onClick={refreshStats}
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

  const statCards = [
    {
      title: "Total Incidents",
      value: stats.totalIncidents,
      icon: Ticket,
      color: "blue",
    },
    {
      title: "Open Incidents",
      value: stats.openIncidents,
      icon: CircleDot,
      color: "orange",
    },
    {
      title: "In Progress",
      value: stats.inProgressIncidents,
      icon: Clock3,
      color: "amber",
    },
    {
      title: "Resolved",
      value: stats.resolvedIncidents,
      icon: CheckCircle2,
      color: "green",
    },
  ];

  return (
    <div className="mx-auto w-full max-w-7xl">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-slate-900">
            Dashboard
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Monitor and manage your IT incidents.
          </p>
        </div>
        <button
          type="button"
          onClick={refreshStats}
          disabled={refreshing}
          aria-label="Refresh dashboard statistics"
          className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <RefreshCw
            size={16}
            className={refreshing ? "animate-spin" : ""}
            aria-hidden="true"
          />
          {refreshing ? "Refreshing…" : "Refresh"}
        </button>
      </div>

      {errorMessage && (
        <div
          className="mb-5 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900"
          role="alert"
        >
          <AlertCircle className="mt-0.5 shrink-0 text-amber-700" size={18} aria-hidden="true" />
          <div className="flex-1">
            <p className="font-medium">{errorMessage}</p>
            <button
              type="button"
              onClick={refreshStats}
              disabled={refreshing}
              className="mt-2 font-semibold text-amber-900 underline decoration-amber-500 underline-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {refreshing ? "Retrying…" : "Try refreshing again"}
            </button>
          </div>
        </div>
      )}

      <section
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
        aria-label="Incident statistics"
      >
        {statCards.map((card) => (
          <StatCard key={card.title} {...card} />
        ))}
      </section>

      <section className="mt-6 grid grid-cols-1 gap-5 xl:grid-cols-2">
        <PriorityChart incidentsByPriority={stats.incidentsByPriority} />
        <CategoryChart incidentsByCategory={stats.incidentsByCategory} />
      </section>

      <div className="mt-6">
        <RecentIncidents incidents={stats.recentIncidents} />
      </div>
    </div>
  );
}

export default DashboardPage;
