import { NavLink, useNavigate } from "react-router-dom";
import { adminFetch } from "../../services/adminApi";
function AdminSidebar() {
    const navigate = useNavigate();

    const handleLogout = async () => {

        try {

            const response = await adminFetch(
                "http://localhost:8080/api/auth/logout",
                { method: "POST" }
            );

            if (response.ok) {
                navigate("/admin/login", { replace: true });
            } else {
                alert("Logout failed.");
            }

        } catch {
            alert("Server connection failed.");
        }
    };
    return (
        <aside className="admin-sidebar">
            <div className="admin-brand">
                <h2>Viorra Café</h2>
                <p>Administration</p>
            </div>

            <nav className="admin-navigation">
                <NavLink to="/admin" end>
                    Dashboard
                </NavLink>

                <NavLink to="/admin/products">
                    Products
                </NavLink>

                <NavLink to="/admin/orders">
                    Orders
                </NavLink>

                <NavLink to="/admin/reservations">
                    Reservations
                </NavLink>

                <NavLink to="/admin/tables">
                    Tables
                </NavLink>
                <button
                    type="button"
                    className="admin-logout"
                    onClick={handleLogout}
                >
                    Logout
                </button>
                <NavLink to="/">
                    Back to Website
                </NavLink>
            </nav>
        </aside>
    );
}

export default AdminSidebar;