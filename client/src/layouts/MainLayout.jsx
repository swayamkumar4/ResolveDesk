import { useEffect, useState } from "react";
import { matchPath, Outlet, useLocation } from "react-router-dom";
import Header from "./Header.jsx";
import Sidebar from "./Sidebar.jsx";

const getPageTitle = (pathname) => {
  if (matchPath({ path: "/", end: true }, pathname)) return "Dashboard";
  if (matchPath({ path: "/incidents", end: true }, pathname)) return "Incidents";
  if (matchPath({ path: "/incidents/new", end: true }, pathname)) {
    return "New Incident";
  }
  if (matchPath({ path: "/incidents/:id/edit", end: true }, pathname)) {
    return "Edit Incident";
  }
  return "Page Not Found";
};

function MainLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const { pathname } = useLocation();

  const closeSidebar = () => setIsSidebarOpen(false);

  useEffect(() => {
    setIsSidebarOpen(false);
  }, [pathname]);

  return (
    <div className="flex min-h-screen w-full overflow-hidden bg-slate-50 text-slate-900">
      {isSidebarOpen && (
        <button
          type="button"
          aria-label="Close navigation menu"
          onClick={closeSidebar}
          className="fixed inset-0 z-30 bg-slate-950/50 lg:hidden"
        />
      )}
      <Sidebar isOpen={isSidebarOpen} onClose={closeSidebar} />
      <div className="flex min-h-screen min-w-0 flex-1 flex-col">
        <Header
          pageTitle={getPageTitle(pathname)}
          onMenuClick={() => setIsSidebarOpen(true)}
        />
        <main className="min-w-0 flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default MainLayout;
