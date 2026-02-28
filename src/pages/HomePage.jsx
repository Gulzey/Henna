import { Link } from "react-router-dom";
import HeroBackground from "../components/HeroBackground";
import styles from "./HomePage.module.css";

function HomePage() {
  return (
    <main className={styles.page}>
      <HeroBackground />
      <section className={styles.hero}>
        <h1>Henna by Hamda</h1>
        <div className={styles.buttons}>
          <Link to="/gallery" className={styles.primary}>
            Gallery
          </Link>
          <Link to="/contact" className={styles.secondary}>
            Get in Touch
          </Link>
        </div>

        <div className={styles.infoCard}>
          <p>
            Elegant bridal, festive, and custom henna designs crafted with precision and care.
          </p>
          <p>
            Based in Bristol and available for weddings, private bookings, and special occasions.
          </p>
          <p>
            Natural henna paste, modern and traditional styles, and a calm experience.
          </p>
        </div>
      </section>
    </main>
  );
}

export default HomePage;
