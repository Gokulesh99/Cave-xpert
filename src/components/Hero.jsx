import { useEffect, useState } from 'react';
import styles from './Hero.module.css';

export default function Hero() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => { const t = setTimeout(() => setMounted(true), 80); return () => clearTimeout(t); }, []);

  return (
    <section className={styles.hero} id="hero">
      {/* Founder image as full-bleed background (right half) */}
      <div className={styles.imagePane}>
        <img
          src="/images/founder.jpg"
          alt="Shane Goodgie — Pilot & Founder"
          className={styles.founderImg}
        />
        <div className={styles.imageFade} />
      </div>

      {/* Grain texture overlay */}
      <div className={styles.grain} aria-hidden="true" />

      {/* Content */}
      <div className={`${styles.content} ${mounted ? styles.contentVisible : ''}`}>
        <p className={`label ${styles.eyebrow}`}>CAVE XPERT INC. — EST. 2024</p>

        <h1 className={styles.heading}>
          <span className={styles.headLine1}>You don't just</span>
          <span className={styles.headLine2}>live here.</span>
          <span className={styles.headLine3}>You win.</span>
        </h1>

        <p className={styles.sub}>
          A global transformation ecosystem built on discipline, identity, and purpose.
          From St. Vincent to Dubai — built for the world.
        </p>

        <div className={styles.actions}>
          <a href="https://cheripic.com/" className={styles.btnPrimary}>JOIN CHERIPIC →</a>
          <a href="https://www.arkxpert.com/" className={styles.btnSecondary}>EXPLORE ARK XPERT →</a>
        </div>

        <div className={styles.founder}>
          <span className={styles.founderLine} />
          <span className={styles.founderName}>SHANE GOODGIE — PILOT · FOUNDER</span>
        </div>
      </div>
    </section>
  );
}
