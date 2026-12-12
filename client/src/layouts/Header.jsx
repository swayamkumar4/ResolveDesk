import { Menu, LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import { removeToken } from "../utils/auth.js";

function Header({
    pageTitle = "Dashboard",
    onMenuClick
}) {
    const navigate = useNavigate();

    const handleLogout = () => {
        removeToken();

        toast.success("Logged out successfully");

        navigate("/login", { replace: true });
    };

    return (
        <header className="flex min-h-[72px] items-center justify-between gap-3 border-b border-slate-200 bg-white px-4 py-3 sm:px-6 lg:px-8">

            <div className="flex min-w-0 items-center gap-3">

                <button
                    type="button"
                    onClick={onMenuClick}
                    aria-label="Open navigation menu"
                    className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
                >
                    <Menu size={24} />
                </button>

                <div className="min-w-0">

                    <h1 className="truncate text-lg font-semibold text-slate-900 sm:text-xl">
                        {pageTitle}
                    </h1>

                    <p className="hidden text-sm text-slate-500 sm:block">
                        IT Incident Management System
                    </p>

                </div>

            </div>

            <button
                type="button"
                onClick={handleLogout}
                aria-label="Logout"
                className="flex shrink-0 items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-600 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600"
            >
                <LogOut size={18} />

                <span className="hidden sm:inline">
                    Logout
                </span>

            </button>

        </header>
    );
}

export default Header;