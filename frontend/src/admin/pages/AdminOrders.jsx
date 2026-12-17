function AdminOrders() {
    return (
        <div className="admin-orders">

            <h1>Order Management</h1>
            <p>Manage customer orders and scheduled pickups.</p>

            <div className="admin-stats">

                <div className="admin-stat-card">
                    <h3>Total Orders</h3>
                    <h2>—</h2>
                </div>

                <div className="admin-stat-card">
                    <h3>Pending Orders</h3>
                    <h2>—</h2>
                </div>

                <div className="admin-stat-card">
                    <h3>Ready for Pickup</h3>
                    <h2>—</h2>
                </div>

                <div className="admin-stat-card">
                    <h3>Completed Orders</h3>
                    <h2>—</h2>
                </div>

            </div>

            <section className="admin-panel">

                <div className="admin-panel-header">
                    <h2>All Orders</h2>

                    <select className="admin-select" disabled>
                        <option>All Statuses</option>
                        <option>Pending</option>
                        <option>Preparing</option>
                        <option>Ready</option>
                        <option>Completed</option>
                        <option>Cancelled</option>
                    </select>
                </div>

                <table className="admin-table">
                    <thead>
                    <tr>
                        <th>Order ID</th>
                        <th>Customer</th>
                        <th>Phone Number</th>
                        <th>Order Type</th>
                        <th>Pickup Time</th>
                        <th>Total Amount</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                    </thead>

                    <tbody>
                    <tr>
                        <td colSpan={8}>
                            Order API not connected yet.
                        </td>
                    </tr>
                    </tbody>
                </table>

            </section>
        </div>
    );
}

export default AdminOrders;