import styles from "./ProductCard.module.css";
import { useCart } from "../context/CartContext";

function ProductCard({ product }) {

  const { addToCart } = useCart();

  return (
    <article className={styles.card}>

      <img
        src={product.image}
        alt={product.name}
        className={styles.image}
      />

      <div className={styles.content}>

        <h3>{product.name}</h3>
        <p>{product.description}</p>

        <div className={styles.bottom}>

          <span>₹{product.price}</span>

          <button onClick={() => addToCart(product)}>
            Add to Cart +
          </button>

        </div>

      </div>

    </article>
  );
}

export default ProductCard;