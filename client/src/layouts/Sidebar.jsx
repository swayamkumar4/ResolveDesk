import { useEffect, useState } from "react";
import {
  ClipboardList,
  CirclePlus,
  LayoutDashboard,
  X,
} from "lucide-react";
import { Link, matchPath, useLocation } from "react-router-dom";

const navigationItems = [
  { label: "Dashboard", icon: LayoutDashboard, to: "/", matches: ["/"] },
  {
    label: "Incidents",
    icon: ClipboardList,
    to: "/incidents",
    matches: ["/incidents", "/incidents/:id/edit"],
  },
  {
    label: "New Incident",
    icon: CirclePlus,
    to: "/incidents/new",
    matches: ["/incidents/new"],
  },
];

function Sidebar({ isOpen, onClose }) {
  const { pathname } = useLocation();
  const [isDesktop, setIsDesktop] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(min-width: 1024px)").matches,
  );
  const shouldBeInert = !isOpen && !isDesktop;

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 1024px)");
    const updateDesktopState = (event) => setIsDesktop(event.matches);

    setIsDesktop(mediaQuery.matches);
    mediaQuery.addEventListener("change", updateDesktopState);
    return () => mediaQuery.removeEventListener("change", updateDesktopState);
  }, []);

  return (
    <aside
      inert={shouldBeInert}
      aria-hidden={shouldBeInert ? true : undefined}
      className={`fixed inset-y-0 left-0 z-40 flex w-72 flex-col bg-[#0f172a] text-slate-200 transition-transform duration-200 lg:static lg:translate-x-0 ${
        isOpen ? "translate-x-0" : "-translate-x-full"
      }`}
      aria-label="Main sidebar"
    >
      <div className="flex items-center justify-between border-b border-slate-700/70 px-6 py-5">
        <div className="flex items-center gap-3">
          <div className="grid size-10 place-items-center rounded-xl bg-blue-600 text-lg font-bold text-white shadow-sm">
            R
          </div>
          <div>
            <p className="font-semibold tracking-tight text-white">ResolveDesk</p>
            <p className="mt-0.5 text-xs text-slate-400">
              IT Incident Management
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close navigation menu"
          className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-800 hover:text-white lg:hidden"
        >
          <X size={20} aria-hidden="true" />
        </button>
      </div>

      <nav className="flex-1 px-4 py-6" aria-label="Workspace navigation">
        <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
          Workspace
        </p>
        <ul className="space-y-1.5">
          {navigationItems.map(({ label, icon: Icon, to, matches }) => {
            const isActive = matches.some((path) =>
              matchPath({ path, end: true }, pathname),
            );

            return (
              <li key={label}>
                <Link
                  to={to}
                  onClick={onClose}
                  aria-current={isActive ? "page" : undefined}
                  className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm font-medium transition ${
                    isActive
                      ? "bg-blue-600 text-white shadow-sm"
                      : "text-slate-300 hover:bg-slate-800 hover:text-white"
                  }`}
                >
                  <Icon size={18} aria-hidden="true" />
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <footer className="border-t border-slate-700/70 px-6 py-4">
        <p className="text-sm font-medium text-slate-200">ResolveDesk</p>
        <p className="mt-1 text-xs text-slate-500">IT Support Workspace</p>
      </footer>
    </aside>
  );
}

export default Sidebar;
