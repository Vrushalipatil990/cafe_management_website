import { Fragment, useEffect, useRef, useState } from "react";
import { adminFetch } from "../../services/adminApi";

const API = "http://localhost:8080/api/orders";
const statuses = ["PENDING", "PREPARING", "READY", "COMPLETED", "CANCELLED"];
const nextStatus = { PENDING: "PREPARING", PREPARING: "READY", READY: "COMPLETED" };
const actionLabel = { PREPARING: "Start preparation", READY: "Mark ready", COMPLETED: "Complete order" };
const money = value => `₹${Number(value).toFixed(2)}`;
const dateTime = value => value ? value.replace("T", " ").slice(0, 16) : "—";

async function request(url, options) {
    const response = await adminFetch(url, options);
    const data = await response.json().catch(() => null);
    if (!response.ok) throw new Error(data?.message || `Request failed (${response.status})`);
    if (!data) throw new Error("Invalid server response. Refresh before retrying.");
    return data;
}

function AdminOrders() {
    const [orders, setOrders] = useState([]);
    const [filter, setFilter] = useState("ALL");
    const [expanded, setExpanded] = useState(null);
    const [loading, setLoading] = useState(true);
    const [loaded, setLoaded] = useState(false);
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState("");
    const [notice, setNotice] = useState("");
    const lock = useRef(false);

    async function loadOrders(signal) {
        setLoading(true);
        setError("");
        try {
            const data = await request(API, { signal });
            if (!Array.isArray(data)) throw new Error("Expected an order list.");
            if (!signal?.aborted) {
                setOrders(data.sort((a, b) => b.id - a.id));
                setLoaded(true);
            }
        } catch (err) {
            if (!signal?.aborted) setError(err.message);
        } finally {
            if (!signal?.aborted) setLoading(false);
        }
    }

    useEffect(() => {
        const controller = new AbortController();
        loadOrders(controller.signal);
        return () => controller.abort();
    }, []);

    async function updateOrder(order, path, body) {
        if (lock.current || loading) return;
        if (path === "cancel/approve" && !window.confirm(`Approve cancellation for order #${order.id}?`)) return;
        lock.current = true;
        setBusy(true);
        setError("");
        setNotice("");
        try {
            const updated = await request(`${API}/${order.id}/${path}`, {
                method: "PATCH",
                ...(body ? { headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) } : {})
            });
            if (updated.id !== order.id) throw new Error("Unexpected order response. Refresh before retrying.");
            setOrders(previous => previous.map(item => item.id === updated.id ? updated : item));
            setNotice(`Order #${order.id} updated successfully.`);
        } catch (err) {
            setError(`${err.message} Refresh orders before retrying.`);
        } finally {
            lock.current = false;
            setBusy(false);
        }
    }

    const count = status => orders.filter(order => order.orderStatus === status).length;
    const visible = orders.filter(order => filter === "ALL" || (filter === "REQUESTED" ? order.cancellationStatus === "REQUESTED" : order.orderStatus === filter));
    const stats = [["Total Orders", orders.length], ["Pending Orders", count("PENDING")], ["Ready Orders", count("READY")], ["Completed Orders", count("COMPLETED")], ["Cancellation Requests", orders.filter(o => o.cancellationStatus === "REQUESTED").length]];

    return (
        <div className="admin-orders">
            <h1>Order Management</h1>
            <p>Manage customer orders and scheduled pickups.</p>
            <div className="admin-stats">
                {stats.map(([label, value]) => <div className="admin-stat-card" key={label}><h3>{label}</h3><h2>{loaded ? value : "—"}</h2></div>)}
            </div>
            <section className="admin-panel">
                <div className="admin-panel-header">
                    <h2>All Orders</h2>
                    <div className="admin-filters">
                        <select aria-label="Filter orders" className="admin-select" value={filter} onChange={e => setFilter(e.target.value)}>
                            <option value="ALL">All Statuses</option>
                            {statuses.map(status => <option key={status} value={status}>{status}</option>)}
                            <option value="REQUESTED">Cancellation Requests</option>
                        </select>
                        <button className="admin-btn" disabled={loading || busy} onClick={() => { setNotice(""); loadOrders(); }}>Refresh</button>
                    </div>
                </div>
                {error && <p className="admin-order-error" role="alert">{error}</p>}
                {notice && <p className="admin-order-notice" role="status">{notice}</p>}
                <table className="admin-table">
                    <thead><tr>{["Order ID", "Customer", "Phone Number", "Order Type", "Pickup / Arrival", "Total Amount", "Status", "Actions"].map(label => <th key={label}>{label}</th>)}</tr></thead>
                    <tbody>
                        {loading ? <tr><td colSpan={8}>Loading orders...</td></tr> : !loaded ? <tr><td colSpan={8}>Orders could not be loaded.</td></tr> : visible.length === 0 ? <tr><td colSpan={8}>No matching orders.</td></tr> : visible.map(order => {
                            const pendingCancel = order.cancellationStatus === "REQUESTED";
                            const next = nextStatus[order.orderStatus];
                            const eligible = ["PENDING", "PREPARING"].includes(order.orderStatus);
                            return <Fragment key={order.id}>
                                <tr>
                                    <td>#{order.id}</td><td>{order.customerName}</td><td>{order.phoneNumber}</td>
                                    <td>{order.orderType === "PICKUP" ? "Pickup" : "Reserve & Pre-order"}</td>
                                    <td>{order.reservation ? `${order.reservation.reservationDate} ${order.reservation.startTime}` : dateTime(order.pickupTime)}</td>
                                    <td>{money(order.totalAmount)}</td>
                                    <td><span className={`admin-status order-${order.orderStatus.toLowerCase()}`}>{order.orderStatus}</span>{order.cancellationStatus && order.cancellationStatus !== "NONE" && <small className="admin-cancel-label">Cancellation: {order.cancellationStatus}</small>}</td>
                                    <td><div className="admin-order-actions">
                                        <button className="admin-btn admin-order-secondary" aria-expanded={expanded === order.id} onClick={() => setExpanded(expanded === order.id ? null : order.id)}>{expanded === order.id ? "Hide" : "Details"}</button>
                                        {pendingCancel ? <><button className="admin-btn admin-order-danger" disabled={busy || !eligible} onClick={() => updateOrder(order, "cancel/approve")}>Approve</button><button className="admin-btn admin-order-secondary" disabled={busy || !eligible} onClick={() => updateOrder(order, "cancel/reject")}>Reject</button></> : next && <button className="admin-btn" disabled={busy} onClick={() => updateOrder(order, "status", { status: next })}>{actionLabel[next]}</button>}
                                    </div></td>
                                </tr>
                                {expanded === order.id && <tr><td colSpan={8} className="admin-order-details">
                                    <h3>Order #{order.id} details</h3>
                                    <p>Placed: {dateTime(order.createdAt)}</p>
                                    {order.items?.map((item, i) => <div className="admin-order-item" key={i}><span>{item.productName} × {item.quantity}</span><span>{money(item.totalPrice)}</span></div>)}
                                    <p>Instructions: {order.instructions || "None"}</p>
                                    {order.reservation && <p>Reservation #{order.reservation.id} · Table {order.reservation.tableNumber} · {order.reservation.guestCount} guests · {order.reservation.status}</p>}
                                    {order.cancellationReason && <p>Cancellation reason: {order.cancellationReason}</p>}
                                    {order.cancellationRequestedAt && <p>Requested: {dateTime(order.cancellationRequestedAt)}</p>}
                                    {order.completedAt && <p>Completed: {dateTime(order.completedAt)}</p>}
                                    {order.cancelledAt && <p>Cancelled: {dateTime(order.cancelledAt)}</p>}
                                </td></tr>}
                            </Fragment>;
                        })}
                    </tbody>
                </table>
            </section>
        </div>
    );
}

export default AdminOrders;
