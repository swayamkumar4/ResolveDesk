import { useSyncExternalStore } from "react";
import { Navigate, Outlet } from "react-router-dom";

import {
    getToken,
    subscribeAuth
} from "../../utils/auth.js";

function ProtectedRoute() {
    const token = useSyncExternalStore(
        subscribeAuth,
        getToken
    );

    if (!token) {
        return <Navigate to="/login" replace />;
    }

    return <Outlet />;
}

export default ProtectedRoute;