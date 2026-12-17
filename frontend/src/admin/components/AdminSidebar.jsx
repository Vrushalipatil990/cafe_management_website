import { NavLink } from "react-router-dom";

function AdminSidebar() {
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

                <NavLink to="/">
                    Back to Website
                </NavLink>
            </nav>
        </aside>
    );
}

export default AdminSidebar;