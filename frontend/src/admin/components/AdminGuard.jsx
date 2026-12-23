import { useEffect, useState } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { adminFetch } from "../../services/adminApi";

function AdminGuard() {

    const [status, setStatus] = useState("loading");

    useEffect(() => {

        adminFetch("http://localhost:8080/api/auth/me")
            .then(response => {
                if (response.ok) {
                    setStatus("authenticated");
                } else if ([401, 403].includes(response.status)) {
                    setStatus("unauthenticated");
                } else {
                    setStatus("error");
                }
            })
            .catch(() => setStatus("error"));

    }, []);

    if (status === "loading") {
        return <p>Checking authentication...</p>;
    }

    if (status === "error") {
        return <p>Unable to connect to the server.</p>;
    }

    if (status === "unauthenticated") {
        return <Navigate to="/admin/login" replace />;
    }

    return <Outlet />;
}

export default AdminGuard;