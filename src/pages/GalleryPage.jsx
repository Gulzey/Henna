import { useMemo, useState } from "react";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import hennaImages from "../data/hennaImages";
import styles from "./GalleryPage.module.css";

function GalleryPage() {
  const [index, setIndex] = useState(-1);
  const slides = useMemo(() => hennaImages.map(({ src, alt }) => ({ src, alt })), []);

  return (
    <main className={styles.page}>
      <div className={styles.content}>
        <section className={styles.header}>
          <h1>Gallery</h1>
          <p>A curated look at bridal and event henna work by Hamda.</p>
        </section>

        <section className={styles.grid}>
          {hennaImages.map((image, imgIndex) => (
            <button
              className={styles.card}
              type="button"
              key={image.src}
              onClick={() => setIndex(imgIndex)}
              aria-label={`Open image: ${image.alt}`}
            >
              <img src={image.src} alt={image.alt} loading="lazy" />
            </button>
          ))}
        </section>
      </div>

      <Lightbox open={index >= 0} close={() => setIndex(-1)} index={index} slides={slides} />
    </main>
  );
}

export default GalleryPage;
