import styles from "./Navbar.module.css";
import{useCart} from "../context/CartContext";
import{Link} from "react-router-dom";

function Navbar() {
  const { cartCount } = useCart();
  return (
    <header className={styles.navbar}>
      <a href="/" className={styles.logo}>
        Viorra<span>.</span>
        <small>CAFÉ</small>
      </a>

      <nav className={styles.navLinks}>
        <Link to="/">Home</Link>
        <a href="/#menu">Menu</a>
        <a href="/#pastries">Signature Pastries</a>
        <a href="/#about">About Us</a>
      </nav>

      <a href="/#menu" className={styles.orderButton}>
        Order Now
      </a>
        <Link to="/my-orders">My Orders</Link>
      <Link
  to="/reservation"
  className={styles.reserveButton}
>
  Reserve a Table
</Link>
      <Link to="/cart" className={styles.cartButton}>
  🛒 Cart
  <span className={styles.cartCount}>
    {cartCount}
  </span>
</Link>
    </header>
  );
}

export default Navbar;