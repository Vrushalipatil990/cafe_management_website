import { useRef, useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import styles from "./Checkout.module.css";
import { saveOrder } from "../services/orderStorage";
function Checkout() {

  const { cart, cartTotal, clearCart } = useCart();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [confirmation, setConfirmation] = useState(null);
  const submitting = useRef(false);
  const [trackingSaved, setTrackingSaved] = useState(false);
  const [formData, setFormData] = useState({
    customerName: "",
    phone: "",
    orderType: "PICKUP",
    pickupMinutes: "30",
    reservationDate: "",
    reservationTime: "",
    guests: "2",
    instructions: ""
  });

  const formatDate = (date) => {
    return new Date(
      date.getTime() - date.getTimezoneOffset() * 60000
    ).toISOString().split("T")[0];
  };

  const today = new Date();
  const minDate = formatDate(today);

  const futureDate = new Date();
  futureDate.setDate(futureDate.getDate() + 10);

  const maxDate = formatDate(futureDate);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (submitting.current || !cart.length) return;
    setError("");

    const order = {
      customerName: formData.customerName.trim(),
      phone: formData.phone,
      orderType: formData.orderType,
      instructions: formData.instructions,

      items: cart.map((item) => ({
        productId: item.id,
        quantity: item.quantity
      }))
    };

    if (formData.orderType === "PICKUP") {

      order.pickupMinutes = Number(formData.pickupMinutes);

    } else {

      const arrival = new Date(
        `${formData.reservationDate}T${formData.reservationTime}`
      );

      if (Number.isNaN(arrival.getTime()) || arrival <= new Date()) {
        setError("Please select a future reservation time.");
        return;
      }

      order.reservationDate = formData.reservationDate;
      order.reservationTime = formData.reservationTime;
      order.guests = Number(formData.guests);
    }

    submitting.current = true;
    setLoading(true);
    try {
      const response = await fetch("http://localhost:8080/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(order)
      });
      const data = await response.json().catch(() => null);
      if (!response.ok) {
        const details = data && Object.values(data)
          .filter(value => typeof value === "string").join(". ");
        throw new Error(data?.message || details || `Order failed (${response.status})`);
      }
      if (!data || data.id == null) {
        throw new Error("Order response could not be verified. Check with the café before retrying.");
      }
      setConfirmation(data);
      setTrackingSaved(saveOrder(data));
      clearCart();
    } catch (err) {
      setError(err instanceof TypeError
        ? "Connection interrupted. Check whether the order was received before retrying."
        : err.message);
    } finally {
      submitting.current = false;
      setLoading(false);
    }
  };

  if (confirmation) {
    const reservation = confirmation.reservation;
    return (
      <main className={styles.checkoutPage}>
        <h1>Order Confirmed</h1>
        <section className={styles.confirmation} aria-live="polite">
          <h2>Thank you, {confirmation.customerName}!</h2>
          <p>Order #{confirmation.id} · {confirmation.orderStatus}</p>
          {confirmation.pickupTime && (
            <p>Pickup: {confirmation.pickupTime.replace("T", " ").slice(0, 16)}</p>
          )}
          {reservation && (
            <div>
              <p>Reservation #{reservation.id} · Table {reservation.tableNumber}</p>
              <p>{reservation.reservationDate} · {reservation.startTime} – {reservation.endTime}</p>
              <p>{reservation.guestCount} guests</p>
            </div>
          )}
          {confirmation.items?.map((item, index) => (
            <div key={index} className={styles.summaryRow}>
              <span>{item.productName} × {item.quantity}</span>
              <span>₹{Number(item.totalPrice).toFixed(2)}</span>
            </div>
          ))}
          <div className={styles.total}>
            <span>Total</span>
            <strong>₹{Number(confirmation.totalAmount).toFixed(2)}</strong>
          </div>
          <p>Payment at the café counter.</p>
          {trackingSaved ? (
              <Link to="/my-orders"
                    className={styles.confirmationLink}>
                View My Orders
              </Link>
          ) : (
              <p>Your order was placed, but tracking could not be saved.</p>
          )}
          <Link to="/" className={styles.confirmationLink}>Back to Menu</Link>
        </section>
      </main>
    );
  }

  if (cart.length === 0 && !loading) {
    return <Navigate to="/cart" replace />;
  }

  return (
    <main className={styles.checkoutPage}>

      <h1>Complete Your Order</h1>

      <form
        className={styles.layout}
        onSubmit={handleSubmit}
      >

        <div className={styles.formSection}>

          <h2>Customer Details</h2>

          <label htmlFor="customerName">Full Name</label>

          <input
            id="customerName"
            name="customerName"
            maxLength={60}
            value={formData.customerName}
            onChange={handleChange}
            pattern=".*\S.*"
            required
          />

          <label htmlFor="phone">Phone Number</label>

          <input
            id="phone"
            name="phone"
            type="tel"
            pattern="[0-9]{10}"
            value={formData.phone}
            onChange={handleChange}
            required
          />

          <label htmlFor="orderType">Order Type</label>

          <select
            id="orderType"
            name="orderType"
            value={formData.orderType}
            onChange={handleChange}
          >
            <option value="PICKUP">
              Order & Pickup
            </option>

            <option value="RESERVE_PREORDER">
              Reserve & Pre-order
            </option>
          </select>

          {formData.orderType === "PICKUP" ? (

            <>
              <label htmlFor="pickupMinutes">
                Pickup Time
              </label>

              <select
                id="pickupMinutes"
                name="pickupMinutes"
                value={formData.pickupMinutes}
                onChange={handleChange}
              >
                <option value="15">In 15 minutes</option>
                <option value="30">In 30 minutes</option>
                <option value="60">In 60 minutes</option>
              </select>
            </>

          ) : (

            <>
              <label htmlFor="reservationDate">
                Reservation Date
              </label>

              <input
                id="reservationDate"
                type="date"
                name="reservationDate"
                min={minDate}
                max={maxDate}
                value={formData.reservationDate}
                onChange={handleChange}
                required
              />

              <label htmlFor="reservationTime">
                Arrival Time
              </label>

              <select
                id="reservationTime"
                name="reservationTime"
                value={formData.reservationTime}
                onChange={handleChange}
                required
              >
                <option value="">Select time</option>

                {Array.from({ length: 12 }, (_, i) => {

                  const hour = i + 9;

                  const time =
                    `${String(hour).padStart(2, "0")}:00`;

                  return (
                    <option key={time} value={time}>
                      {hour > 12 ? hour - 12 : hour}:00
                      {hour >= 12 ? " PM" : " AM"}
                    </option>
                  );
                })}

              </select>

              <label htmlFor="guests">
                Number of Guests
              </label>

              <select
                id="guests"
                name="guests"
                value={formData.guests}
                onChange={handleChange}
              >
                {[1, 2, 3, 4, 5, 6].map((number) => (
                  <option key={number} value={number}>
                    {number} {number === 1 ? "Guest" : "Guests"}
                  </option>
                ))}
              </select>

              <p>
                Your coffee will be freshly prepared
                when you arrive.
              </p>
            </>

          )}

          <label htmlFor="instructions">
            Special Instructions
          </label>

          <textarea
            id="instructions"
            name="instructions"
            maxLength={500}
            value={formData.instructions}
            onChange={handleChange}
            placeholder="Less sugar, extra hot..."
            rows="4"
          />

          <Link to="/cart">← Back to Cart</Link>

        </div>

        <aside className={styles.summary}>

          <h2>Order Summary</h2>

          {cart.map((item) => (
            <div
              key={item.id}
              className={styles.summaryRow}
            >
              <span>
                {item.name} × {item.quantity}
              </span>

              <span>
                ₹{item.price * item.quantity}
              </span>
            </div>
          ))}

          <div className={styles.total}>
            <span>Total</span>
            <strong>₹{cartTotal}</strong>
          </div>

          <p>Payment at the café counter</p>

          <div role="alert" className={error ? styles.error : undefined}>{error}</div>
          <button type="submit" disabled={loading}>
            {loading ? "Placing order…" : formData.orderType === "PICKUP"
              ? "Place Pickup Order"
              : "Reserve Table & Pre-order"}
          </button>

        </aside>

      </form>

    </main>
  );
}

export default Checkout;