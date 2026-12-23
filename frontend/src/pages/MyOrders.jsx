import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
    getSavedOrders,
    clearSavedOrders
} from "../services/orderStorage";

import styles from "./MyOrders.module.css";

const API_URL = "http://localhost:8080/api/orders";

function OrderCard({ savedOrder }) {

    const [order, setOrder] = useState(null);
    const [error, setError] = useState("");
    const [reason, setReason] = useState("");
    const [busy, setBusy] = useState(false);

    useEffect(() => {

        if (busy) return;

        const controller = new AbortController();

        async function fetchOrder() {

            try {
                const response = await fetch(
                    `${API_URL}/${savedOrder.id}/track`,
                    {
                        headers: {
                            "X-Order-Token": savedOrder.token
                        },
                        signal: controller.signal,
                        cache: "no-store"
                    }
                );

                if (!response.ok) {
                    throw new Error("Unable to retrieve order.");
                }

                setOrder(await response.json());
                setError("");

            } catch (err) {
                if (err.name !== "AbortError") {
                    setError(err.message);
                }
            }
        }

        fetchOrder();

        const interval = setInterval(fetchOrder, 15000);

        return () => {
            controller.abort();
            clearInterval(interval);
        };

    }, [savedOrder.id, savedOrder.token, busy]);

    async function cancelOrder(event) {

        event.preventDefault();

        if (!window.confirm("Do you want to cancel this order?")) {
            return;
        }

        setBusy(true);

        try {
            const response = await fetch(
                `${API_URL}/${savedOrder.id}/track/cancel`,
                {
                    method: "PATCH",
                    headers: {
                        "Content-Type": "application/json",
                        "X-Order-Token": savedOrder.token
                    },
                    body: JSON.stringify({ reason: reason.trim() })
                }
            );

            if (!response.ok) {
                throw new Error("Cancellation could not be processed.");
            }

            setOrder(await response.json());
            setReason("");

        } catch (err) {
            alert(err.message);
        } finally {
            setBusy(false);
        }
    }

    if (!order) {
        return (
            <article className={styles.card}>
                <p>Order #{savedOrder.id}</p>
                <p>{error || "Loading order..."}</p>
            </article>
        );
    }

    const canCancel =
        ["PENDING", "PREPARING"].includes(order.orderStatus)
        && order.cancellationStatus !== "REQUESTED";

    return (
        <article className={styles.card}>

            <div className={styles.heading}>
                <h2>Order #{order.id}</h2>
                <span className={styles.status}>
                    {order.orderStatus}
                </span>
            </div>

            <p>
                {order.orderType === "PICKUP"
                    ? "Order & Pickup"
                    : "Reserve & Pre-order"}
            </p>

            {error && <p role="alert">{error}</p>}

            {order.pickupTime && (
                <p>Pickup: {order.pickupTime.replace("T", " ")}</p>
            )}

            {order.items.map(item => (
                <div className={styles.row}
                     key={item.productId}>

                    <span>
                        {item.productName} × {item.quantity}
                    </span>

                    <strong>
                        ₹{Number(item.totalPrice).toFixed(2)}
                    </strong>
                </div>
            ))}

            <div className={styles.total}>
                <span>Total</span>
                <strong>
                    ₹{Number(order.totalAmount).toFixed(2)}
                </strong>
            </div>

            {order.cancellationStatus !== "NONE" && (
                <p>
                    Cancellation: {order.cancellationStatus}
                </p>
            )}

            {canCancel && (
                <form onSubmit={cancelOrder}
                      className={styles.cancelForm}>

                    <textarea
                        placeholder="Reason for cancellation"
                        value={reason}
                        onChange={e => setReason(e.target.value)}
                        maxLength={500}
                        required
                    />

                    <p>
                        Orders pending for less than 10 minutes
                        can be cancelled directly.
                        Other eligible orders require admin approval.
                    </p>

                    {order.reservation && (
                        <p>
                            Cancelling food does not cancel
                            your table reservation.
                        </p>
                    )}

                    <button type="submit" disabled={busy}>
                        {busy ? "Please wait..." : "Cancel Order"}
                    </button>

                </form>
            )}

        </article>
    );
}

function MyOrders() {

    const [orders, setOrders] = useState(getSavedOrders);

    const forgetHistory = () => {
        if (window.confirm(
            "Remove order history from this browser? This will not cancel your orders."
        )) {
            try {
                clearSavedOrders();
                setOrders([]);
            } catch {
                alert("Unable to clear history.");
            }
        }
    };

    return (
        <main className={styles.page}>

            <h1>My Orders</h1>

            {orders.length === 0 ? (

                <div className={styles.empty}>
                    <h2>No saved orders</h2>
                    <p>Your orders from this browser will appear here.</p>
                    <Link to="/">Explore Menu</Link>
                </div>

            ) : (

                <>
                    {orders.map(order => (
                        <OrderCard key={order.id}
                                   savedOrder={order} />
                    ))}

                    <button type="button" onClick={forgetHistory}>
                        Clear history from this device
                    </button>
                </>

            )}

        </main>
    );
}

export default MyOrders;