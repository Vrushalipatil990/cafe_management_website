import { useEffect, useState } from "react";
import { adminFetch } from "../../services/adminApi";

const API = "http://localhost:8080/api";
const money = value => Number(value).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

function AdminDashboard() {
    const [data, setData] = useState(null);
    const [error, setError] = useState("");
    const [refresh, setRefresh] = useState(0);
    useEffect(() => {
        const controller = new AbortController();
        setError("");
        setData(null);
        Promise.all(["orders", "reservations", "tables"].map(async path => {
            const response = await adminFetch(`${API}/${path}`, { signal: controller.signal });
            if (!response.ok) throw new Error(`Failed to load ${path} (${response.status})`);
            const result = await response.json();
            if (!Array.isArray(result)) throw new Error(`Invalid ${path} response`);
            return result;
        })).then(([orders, reservations, tables]) => {
            if (!controller.signal.aborted) setData({ orders, reservations, tables });
        }).catch(err => { if (!controller.signal.aborted) setError(err.message); });
        return () => controller.abort();
    }, [refresh]);
    const now = new Date();
    const today = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
    const orders = data?.orders ?? [];
    const reservations = data?.reservations ?? [];
    const tables = data?.tables ?? [];
    const recent = [...orders].sort((a,b) => String(b.createdAt).localeCompare(String(a.createdAt)) || b.id-a.id).slice(0,5);
    const upcoming = reservations.filter(r => r.status === "CONFIRMED" && new Date(`${r.reservationDate}T${r.startTime}`) >= now).sort((a,b) => `${a.reservationDate}T${a.startTime}`.localeCompare(`${b.reservationDate}T${b.startTime}`)).slice(0,5);
    const completedValue = orders.filter(o => o.orderStatus === "COMPLETED").reduce((sum,o) => sum + Number(o.totalAmount), 0);

    return (
        <div className="admin-dashboard">

            <h1>Dashboard</h1>
            <p>Welcome back! Manage your Viorra Café operations.</p>

            <button className="admin-btn" onClick={() => setRefresh(n => n + 1)}>Refresh</button>
            {error && <p role="alert">{error}</p>}
            {!data && !error && <p>Loading dashboard...</p>}
            <div className="admin-stats">

                <div className="admin-stat-card">
                    <h3>Total Orders</h3>
                    <h2>{data ? orders.length : "—"}</h2>
                </div>

                <div className="admin-stat-card">
                    <h3>Today's Confirmed Reservations</h3>
                    <h2>{data ? reservations.filter(r => r.reservationDate === today && r.status === "CONFIRMED").length : "—"}</h2>
                </div>

                <div className="admin-stat-card">
                    <h3>Completed Order Value</h3>
                    <h2>₹ {data ? money(completedValue) : "—"}</h2>
                </div>

                <div className="admin-stat-card">
                    <h3>Active Tables</h3>
                    <h2>{data ? tables.filter(t => t.active).length : "—"}</h2>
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
                    {recent.map(o => <tr key={o.id}><td>{o.id}</td><td>{o.customerName}</td><td>{o.orderType}</td><td>₹{money(o.totalAmount)}</td><td>{o.orderStatus}</td></tr>)}
                    {!recent.length && <tr><td colSpan={5}>{data ? "No orders found." : "Order data unavailable."}</td></tr>}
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
                    {upcoming.map(r => <tr key={r.id}><td>{r.customerName}</td><td>{r.tableNumber}</td><td>{r.guestCount}</td><td>{r.reservationDate}</td><td>{r.startTime}</td><td>{r.status}</td></tr>)}
                    {!upcoming.length && <tr><td colSpan={6}>{data ? "No upcoming reservations." : "Reservation data unavailable."}</td></tr>}
                    </tbody>
                </table>

            </section>

        </div>
    );
}

export default AdminDashboard;