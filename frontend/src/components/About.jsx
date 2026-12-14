import styles from "./About.module.css";

function About() {
  return (
    <section id="about" className={styles.about}>
      <span>THE VIORRA STORY</span>

      <h2>More Than Just Coffee.</h2>

      <p>
        At Viorra, we believe that everyday moments
        deserve a little indulgence. From carefully
        brewed coffee to exclusive house-made pastries,
        every creation is crafted with passion and care.
      </p>

      <p>
        Take a moment. Enjoy the little things.
        Make every sip memorable.
      </p>

      <a href="#menu">Discover Our Menu</a>
    </section>
  );
}

export default About;