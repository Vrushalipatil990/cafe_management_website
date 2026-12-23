import { useEffect, useState, useRef } from "react";

const API = "http://localhost:8080/api/reservations";
import { adminFetch } from "../../services/adminApi";
function AdminReservations() {
    const [reservations, setReservations] = useState([]);
    const [date, setDate] = useState("");
    const [status, setStatus] = useState("ALL");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [busy, setBusy] = useState(false);
    const lock = useRef(false);
    const today = new Intl.DateTimeFormat("en-CA", {
        timeZone: "Asia/Kolkata", year: "numeric", month: "2-digit", day: "2-digit"
    }).format(new Date());

    async function loadReservations() {
        if (lock.current) return;
        lock.current = true;
        setLoading(true);
        setError("");
        try {
            const response = await adminFetch(API);
            if (!response.ok) throw new Error(`Unable to load reservations (${response.status})`);
            const data = await response.json();
            if (!Array.isArray(data)) throw new Error("Unexpected reservation response");
            setReservations(data);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
            lock.current = false;
        }
    }

    useEffect(() => { loadReservations(); }, []);

    async function cancelReservation(id) {
        if (lock.current || !window.confirm(`Cancel reservation #${id}?`)) return;
        lock.current = true;
        setBusy(true);
        setError("");
        try {
            const response = await adminFetch(`${API}/${id}/cancel`, { method: "PATCH" });
            const data = await response.json().catch(() => null);
            if (!response.ok) throw new Error(data?.message || `Cancellation failed (${response.status})`);
            if (!data || data.id !== id || data.status !== "CANCELLED") {
                throw new Error("Cancellation response could not be verified. Refresh before retrying.");
            }
            setReservations(previous => previous.map(r => r.id === id ? data : r));
        } catch (err) {
            setError(err.message);
        } finally {
            setBusy(false);
            lock.current = false;
        }
    }

    const filtered = reservations.filter(r =>
        (!date || r.reservationDate === date) && (status === "ALL" || r.status === status)
    ).sort((a, b) => `${a.reservationDate}T${a.startTime}`.localeCompare(`${b.reservationDate}T${b.startTime}`));

    return (
        <div className="admin-reservations">

            <h1>Reservation Management</h1>
            <p>Manage table bookings and upcoming reservations.</p>

            <div className="admin-stats">

                <div className="admin-stat-card">
                    <h3>Total Reservations</h3>
                    <h2>{loading ? "—" : reservations.length}</h2>
                </div>

                <div className="admin-stat-card">
                    <h3>Today's Confirmed Reservations</h3>
                    <h2>{loading ? "—" : reservations.filter(r => r.reservationDate === today && r.status === "CONFIRMED").length}</h2>
                </div>

                <div className="admin-stat-card">
                    <h3>Confirmed Reservations</h3>
                    <h2>{loading ? "—" : reservations.filter(r => r.status === "CONFIRMED").length}</h2>
                </div>

                <div className="admin-stat-card">
                    <h3>Cancelled Reservations</h3>
                    <h2>{loading ? "—" : reservations.filter(r => r.status === "CANCELLED").length}</h2>
                </div>

            </div>

            <section className="admin-panel">

                <div className="admin-panel-header">
                    <h2>All Reservations</h2>

                    <div className="admin-filters">
                        <input
                            type="date"
                            className="admin-select"
                            value={date}
                            onChange={e => setDate(e.target.value)}
                        />

                        <select className="admin-select" value={status} onChange={e => setStatus(e.target.value)}>
                            <option value="ALL">All Statuses</option>
                            <option value="CONFIRMED">Confirmed</option>
                            <option value="CANCELLED">Cancelled</option>
                        </select>
                        <button className="admin-btn" onClick={() => { setDate(""); setStatus("ALL"); }}>Clear Filters</button>
                        <button className="admin-btn" disabled={loading || busy} onClick={loadReservations}>Refresh</button>
                    </div>
                </div>

                {error && <p role="alert">{error}</p>}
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
                        {loading ? (
                            <tr><td colSpan={10}>Loading reservations...</td></tr>
                        ) : filtered.length === 0 ? (
                            <tr><td colSpan={10}>{error ? "No data available." : "No matching reservations."}</td></tr>
                        ) : filtered.map(r => (
                            <tr key={r.id}>
                                <td>#{r.id}</td>
                                <td>{r.customerName}</td>
                                <td>{r.phoneNumber}</td>
                                <td>{r.tableNumber}</td>
                                <td>{r.guestCount}</td>
                                <td>{r.reservationDate}</td>
                                <td>{r.startTime?.slice(0, 5)}</td>
                                <td>{r.endTime?.slice(0, 5)}</td>
                                <td><span className={`admin-status ${r.status === "CONFIRMED" ? "available" : "unavailable"}`}>{r.status}</span></td>
                                <td>{r.status === "CONFIRMED" ? (
                                    <button className="admin-btn" disabled={busy || loading} onClick={() => cancelReservation(r.id)}>Cancel</button>
                                ) : "—"}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>

            </section>
        </div>
    );
}

export default AdminReservations;