import { Link } from "react-router-dom";
import { useCart } from"../context/CartContext";
import styles from "./Cart.module.css";

function Cart() {
  const {
    cart,
    addToCart,
    decreaseQuantity,
    removeFromCart,
    cartTotal,
    cartCount
  } = useCart();

  return (
    <main className={styles.cartPage}>

      <h1>Your Shopping Cart</h1>
      <p className={styles.subtitle}>
        A little indulgence awaits.
      </p>

      {cart.length === 0 ? (
        <div className={styles.emptyCart}>
          <h2>Your cart is empty</h2>
          <p>Discover our signature coffees and pastries.</p>

          <Link to="/" className={styles.button}>
            Explore Menu
          </Link>
        </div>
      ) : (
        <div className={styles.layout}>

          <div className={styles.items}>

            {cart.map((item) => (
              <div key={item.id} className={styles.cartItem}>

                <img src={item.image} alt={item.name} />

                <div className={styles.details}>
                  <h3>{item.name}</h3>
                  <p>₹{item.price}</p>

                  <div className={styles.quantity}>
                    <button
                      onClick={() => decreaseQuantity(item.id)}
                    >
                      −
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      onClick={() => addToCart(item)}
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className={styles.itemTotal}>
                  <strong>
                    ₹{item.price * item.quantity}
                  </strong>

                  <button
                    className={styles.remove}
                    onClick={() => removeFromCart(item.id)}
                  >
                    Remove
                  </button>
                </div>

              </div>
            ))}

            <Link to="/" className={styles.continueShopping}>
              ← Continue Shopping
            </Link>

          </div>

          <aside className={styles.summary}>
            <h2>Order Summary</h2>

            <div className={styles.summaryRow}>
              <span>Total Items</span>
              <span>{cartCount}</span>
            </div>

            <div className={styles.summaryRow}>
              <span>Subtotal</span>
              <span>₹{cartTotal}</span>
            </div>

            <div className={styles.total}>
              <span>Total</span>
              <strong>₹{cartTotal}</strong>
            </div>

            {/* <button className={styles.checkout} disabled>
              Proceed to Checkout
            </button> */}
            <Link to="/checkout" className={styles.checkout}>
  Proceed to Checkout
</Link>

          </aside>

        </div>
      )}

    </main>
  );
}

export default Cart;