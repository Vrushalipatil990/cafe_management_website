import styles from "./Hero.module.css";
import heroCoffee from "../assets/images/hero-coffee.png";

function Hero() {
  return (
    <section className={styles.hero}>

      <div className={styles.content}>
        <span className={styles.subtitle}>
          THE VIORRA EXPERIENCE
        </span>

        <h1>
          Every sip.
          <span>A little indulgence.</span>
        </h1>

        <p>
          Expertly brewed coffee. Exclusive house-made
          pastries. Your everyday escape.
        </p>

        <a href="#menu" className={styles.menuButton}>
          Explore Our Menu ↗
        </a>
      </div>

      <div className={styles.imageContainer}>
        <img
          src={heroCoffee}
          alt="Viorra Café coffee and signature pastry"
        />
      </div>

    </section>
  );
}

export default Hero;