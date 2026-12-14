import ProductCard from "./ProductCard";
import styles from "./ProductCollection.module.css";

function ProductCollection({
  id,
  subtitle,
  title,
  description,
  products
}) {
  return (
    <section id={id} className={styles.section}>

      <div className={styles.heading}>
        <span>{subtitle}</span>
        <h2>{title}</h2>
        <p>{description}</p>
      </div>

      <div className={styles.grid}>
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
          />
        ))}
      </div>

    </section>
  );
}

export default ProductCollection;