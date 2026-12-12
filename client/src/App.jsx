import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import MainLayout from "./layouts/MainLayout.jsx";

const DashboardPage = lazy(() => import("./pages/DashboardPage.jsx"));
const IncidentsPage = lazy(() => import("./pages/IncidentsPage.jsx"));
const CreateIncidentPage = lazy(() => import("./pages/CreateIncidentPage.jsx"));
const EditIncidentPage = lazy(() => import("./pages/EditIncidentPage.jsx"));
const NotFoundPage = lazy(() => import("./pages/NotFoundPage.jsx"));

function PageLoader() {
  return (
    <div
      className="flex min-h-[300px] flex-col items-center justify-center gap-3"
      role="status"
      aria-live="polite"
    >
      <div
        className="h-9 w-9 animate-spin rounded-full border-4 border-slate-200 border-t-blue-600 motion-reduce:animate-none"
        aria-hidden="true"
      />
      <p className="text-sm font-medium text-slate-500">
        Loading page...
      </p>
    </div>
  );
}

function App() {
  return (
    <>
      <Routes>
        <Route element={<MainLayout />}>
          <Route
            index
            element={
              <Suspense fallback={<PageLoader />}>
                <DashboardPage />
              </Suspense>
            }
          />

          <Route
            path="incidents"
            element={
              <Suspense fallback={<PageLoader />}>
                <IncidentsPage />
              </Suspense>
            }
          />

          <Route
            path="incidents/new"
            element={
              <Suspense fallback={<PageLoader />}>
                <CreateIncidentPage />
              </Suspense>
            }
          />

          <Route
            path="incidents/:id/edit"
            element={
              <Suspense fallback={<PageLoader />}>
                <EditIncidentPage />
              </Suspense>
            }
          />

          <Route
            path="*"
            element={
              <Suspense fallback={<PageLoader />}>
                <NotFoundPage />
              </Suspense>
            }
          />
        </Route>
      </Routes>

      <Toaster position="top-right" />
    </>
  );
}

export default App;