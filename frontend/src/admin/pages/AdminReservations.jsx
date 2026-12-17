function AdminReservations() {
    return (
        <div className="admin-reservations">

            <h1>Reservation Management</h1>
            <p>Manage table bookings and upcoming reservations.</p>

            <div className="admin-stats">

                <div className="admin-stat-card">
                    <h3>Total Reservations</h3>
                    <h2>—</h2>
                </div>

                <div className="admin-stat-card">
                    <h3>Today's Reservations</h3>
                    <h2>—</h2>
                </div>

                <div className="admin-stat-card">
                    <h3>Confirmed Reservations</h3>
                    <h2>—</h2>
                </div>

                <div className="admin-stat-card">
                    <h3>Cancelled Reservations</h3>
                    <h2>—</h2>
                </div>

            </div>

            <section className="admin-panel">

                <div className="admin-panel-header">
                    <h2>All Reservations</h2>

                    <div className="admin-filters">
                        <input
                            type="date"
                            className="admin-select"
                            disabled
                        />

                        <select className="admin-select" disabled>
                            <option>All Statuses</option>
                            <option>Confirmed</option>
                            <option>Completed</option>
                            <option>Cancelled</option>
                        </select>
                    </div>
                </div>

                <table className="admin-table">
                    <thead>
                    <tr>
                        <th>Booking ID</th>
                        <th>Customer</th>
                        <th>Phone Number</th>
                        <th>Table Number</th>
                        <th>Guests</th>
                        <th>Date</th>
                        <th>Start Time</th>
                        <th>End Time</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                    </thead>

                    <tbody>
                    <tr>
                        <td colSpan={10}>
                            Reservation API not connected yet.
                        </td>
                    </tr>
                    </tbody>
                </table>

            </section>
        </div>
    );
}

export default AdminReservations;