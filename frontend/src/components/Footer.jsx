import styles from "./Footer.module.css";
import { Link } from "react-router-dom";
function Footer() {
  return (
    <footer className={styles.footer}>

      <div className={styles.container}>

        <div className={styles.brand}>
          <h2>Viorra<span>.</span></h2>
          <p>Every sip. A little indulgence.</p>
        </div>

        <div className={styles.links}>
          <h3>Explore</h3>
          <a href="/">Home</a>
          <a href="#menu">Coffee</a>
          <a href="#pastries">Signature Indulgences</a>
          <a href="#about">About Us</a>
        </div>

        <div className={styles.links}>
          <h3>Opening Hours</h3>
          <p>Monday – Sunday</p>
          <p>9:00 AM – 10:00 PM</p>
        </div>

      </div>

      <div className={styles.bottom}>

  <span>
    © {new Date().getFullYear()} Viorra Café.
    All rights reserved.
  </span>

        <Link to="/admin" className={styles.adminLogin}>
          Admin Login
        </Link>

      </div>

    </footer>
  );
}

export default Footer;