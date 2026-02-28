import hennaImages from "../data/hennaImages";
import styles from "./HeroBackground.module.css";

const rows = [hennaImages.slice(0, 5), hennaImages.slice(2, 7), hennaImages.slice(4, 9)];

function Track({ images, direction }) {
  const sequence = [...images, ...images];

  return (
    <div className={`${styles.track} ${direction === "left" ? styles.left : styles.right}`}>
      {sequence.map((image, idx) => (
        <img key={`${image.src}-${idx}`} src={image.src} alt="Henna artwork" loading="lazy" />
      ))}
    </div>
  );
}

function HeroBackground() {
  return (
    <div className={styles.bg} aria-hidden="true">
      <div className={styles.overlay} />
      <div className={styles.row}>
        <Track images={rows[0]} direction="right" />
      </div>
      <div className={styles.row}>
        <Track images={rows[1]} direction="left" />
      </div>
      <div className={styles.row}>
        <Track images={rows[2]} direction="right" />
      </div>
    </div>
  );
}

export default HeroBackground;
