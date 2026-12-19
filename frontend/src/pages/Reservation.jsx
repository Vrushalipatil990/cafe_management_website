import { useState } from "react";
import styles from "./Checkout.module.css";

function Reservation() {

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [confirmation, setConfirmation] = useState(null);
  const [formData, setFormData] = useState({
    customerName: "",
    phone: "",
    reservationDate: "",
    reservationTime: "",
    guests: "2",
    specialRequests: ""
  });

  const today = new Date();
  const minDate = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
  ).toISOString().split("T")[0];
  const futureDate = new Date();
futureDate.setDate(futureDate.getDate() + 10);

const maxDate = new Date(
  futureDate.getTime() -
  futureDate.getTimezoneOffset() * 60000
).toISOString().split("T")[0];

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (loading) return;

    setError("");
    setConfirmation(null);

    const arrival = new Date(
        `${formData.reservationDate}T${formData.reservationTime}`
    );

    if (arrival <= new Date()) {
      setError("Please select a future reservation time.");
      return;
    }

    const reservation = {
      customerName: formData.customerName.trim(),
      phoneNumber: formData.phone,
      guestCount: Number(formData.guests),
      reservationDate: formData.reservationDate,
      startTime: `${formData.reservationTime}:00`
    };

    setLoading(true);

    try {
      const response = await fetch(
          "http://localhost:8080/api/reservations",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json"
            },
            body: JSON.stringify(reservation)
          }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
            data.message ||
            Object.values(data).join(", ") ||
            "Reservation failed."
        );
      }

      setConfirmation(data);

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className={styles.checkoutPage}>

      <h1>Reserve Your Experience</h1>

      <form
        className={styles.layout}
        onSubmit={handleSubmit}
      >

        <div className={styles.formSection}>

          <h2>Reservation Details</h2>

          <label htmlFor="customerName">
            Full Name
          </label>

          <input
            id="customerName"
            name="customerName"
            value={formData.customerName}
            onChange={handleChange}
            pattern=".*\S.*"
            required
          />

          <label htmlFor="phone">
            Mobile Number
          </label>

          <input
            id="phone"
            name="phone"
            type="tel"
            pattern="[0-9]{10}"
            value={formData.phone}
            onChange={handleChange}
            required
          />

          <label htmlFor="reservationDate">
            Reservation Date
          </label>

          <input
            id="reservationDate"
            name="reservationDate"
            type="date"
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
              const time = `${String(hour).padStart(2, "0")}:00`;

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

          <label htmlFor="specialRequests">
            Special Requests (Optional)
          </label>

          <textarea
            id="specialRequests"
            name="specialRequests"
            value={formData.specialRequests}
            onChange={handleChange}
            placeholder="Window seating, special occasion..."
            rows="4"
          />

        </div>

        <aside className={styles.summary}>

          <h2>Your Reservation</h2>

          <div className={styles.summaryRow}>
            <span>Date</span>
            <strong>
              {formData.reservationDate || "Not selected"}
            </strong>
          </div>

          <div className={styles.summaryRow}>
            <span>Arrival Time</span>
            <strong>
              {formData.reservationTime || "Not selected"}
            </strong>
          </div>

          <div className={styles.summaryRow}>
            <span>Guests</span>
            <strong>{formData.guests}</strong>
          </div>

          <div className={styles.summaryRow}>
            <span>Duration</span>
            <strong>1 hour</strong>
          </div>

          <p>
            No advance food order required.
            Enjoy freshly prepared coffee when you arrive.
          </p>

          <button type="submit" disabled={loading || !!confirmation}>
            {loading
                ? "Booking your table..."
                : confirmation
                    ? "Reservation Confirmed"
                    : "Confirm Reservation"}
          </button>

          {error && (
              <p style={{ color: "red" }}>
                {error}
              </p>
          )}

          {confirmation && (
              <div style={{ color: "#193d30", marginTop: "20px" }}>
                <h3>Reservation Confirmed!</h3>
                <p>Booking ID: {confirmation.id}</p>
                <p>Table Number: {confirmation.tableNumber}</p>
                <p>Date: {confirmation.reservationDate}</p>
                <p>Arrival: {confirmation.startTime}</p>
                <p>Departure: {confirmation.endTime}</p>
                <p>Guests: {confirmation.guestCount}</p>
              </div>
          )}

        </aside>

      </form>

    </main>
  );
}

export default Reservation;