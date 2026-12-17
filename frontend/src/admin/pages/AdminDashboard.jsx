function AdminDashboard() {
    return (
        <div className="admin-dashboard">

            <h1>Dashboard</h1>
            <p>Welcome back! Manage your Viorra Café operations.</p>

            <div className="admin-stats">

                <div className="admin-stat-card">
                    <h3>Total Orders</h3>
                    <h2>—</h2>
                </div>

                <div className="admin-stat-card">
                    <h3>Today's Reservations</h3>
                    <h2>—</h2>
                </div>

                <div className="admin-stat-card">
                    <h3>Total Revenue</h3>
                    <h2>₹ —</h2>
                </div>

                <div className="admin-stat-card">
                    <h3>Active Tables</h3>
                    <h2>—</h2>
                </div>

            </div>

            <section className="admin-panel">
                <h2>Recent Orders</h2>

                <table className="admin-table">
                    <thead>
                    <tr>
                        <th>Order ID</th>
                        <th>Customer</th>
                        <th>Order Type</th>
                        <th>Amount</th>
                        <th>Status</th>
                    </tr>
                    </thead>

                    <tbody>
                    <tr>
                        <td colSpan={5}>
                            Order data not connected yet.
                        </td>
                    </tr>
                    </tbody>
                </table>
            </section>

            <section className="admin-panel"
                     style={{ marginTop: "24px" }}>

                <h2>Upcoming Reservations</h2>

                <table className="admin-table">
                    <thead>
                    <tr>
                        <th>Customer</th>
                        <th>Table</th>
                        <th>Guests</th>
                        <th>Date</th>
                        <th>Time</th>
                        <th>Status</th>
                    </tr>
                    </thead>

                    <tbody>
                    <tr>
                        <td colSpan={6}>
                            Reservation data not connected yet.
                        </td>
                    </tr>
                    </tbody>
                </table>

            </section>

        </div>
    );
}

export default AdminDashboard;