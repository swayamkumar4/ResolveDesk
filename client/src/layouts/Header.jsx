import { Menu } from "lucide-react";

function Header({ pageTitle = "Dashboard", onMenuClick }) {
  return (
    <header className="flex h-18 shrink-0 items-center gap-4 border-b border-slate-200 bg-white px-4 sm:px-6 lg:px-8">
      <button
        type="button"
        onClick={onMenuClick}
        aria-label="Open navigation menu"
        className="rounded-lg p-2 text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 lg:hidden"
      >
        <Menu size={21} aria-hidden="true" />
      </button>
      <div>
        <h1 className="text-lg font-semibold tracking-tight text-slate-900">
          {pageTitle}
        </h1>
        <p className="mt-0.5 hidden text-sm text-slate-500 sm:block">
          IT Incident Management System
        </p>
      </div>
    </header>
  );
}

export default Header;
