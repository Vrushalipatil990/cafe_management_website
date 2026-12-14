import { useState } from "react";
import styles from "./Checkout.module.css";

function Reservation() {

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

  const handleSubmit = (event) => {
    event.preventDefault();

    const arrival = new Date(
      `${formData.reservationDate}T${formData.reservationTime}`
    );

    if (arrival <= new Date()) {
      alert("Please select a future reservation time.");
      return;
    }

    const reservation = {
      ...formData,
      customerName: formData.customerName.trim(),
      guests: Number(formData.guests)
    };

    console.log("Reservation request:", reservation);

    alert("Reservation details validated. Availability checking is pending.");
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

            {Array.from({ length: 13 }, (_, i) => {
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

          <button type="submit">
            Check Table Availability
          </button>

        </aside>

      </form>

    </main>
  );
}

export default Reservation;