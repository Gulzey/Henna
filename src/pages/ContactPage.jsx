import styles from "./ContactPage.module.css";
import HeroBackground from "../components/HeroBackground";

function ContactPage() {
  return (
    <main className={styles.page}>
      <HeroBackground />
      <section className={styles.card}>
        <h1>Get in Touch</h1>
        <p className={styles.subtitle}>
          Reach out directly for bookings, bridal enquiries, and event availability.
        </p>
        <div className={styles.infoList}>
          <a
            className={styles.infoItem}
            href="https://instagram.com/hennaa.by.hamdaa"
            target="_blank"
            rel="noreferrer"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2Zm0 1.75A4 4 0 0 0 3.75 7.75v8.5a4 4 0 0 0 4 4h8.5a4 4 0 0 0 4-4v-8.5a4 4 0 0 0-4-4h-8.5Zm9.1 1.5a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 1.75A3.25 3.25 0 1 0 12 15.25 3.25 3.25 0 0 0 12 8.75Z" />
            </svg>
            @hennaa.by.hamdaa
          </a>
          <p className={styles.infoText}>hello@hennabyhamda.com</p>
          <p className={styles.infoText}>+44 7700 900123</p>
          <p className={styles.infoText}>Bristol, United Kingdom</p>
        </div>
      </section>
    </main>
  );
}

export default ContactPage;
