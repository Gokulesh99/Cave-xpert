import Reveal from './Reveal';
import Marquee from './Marquee';
import styles from './CTA.module.css';

const MARQUEE_ITEMS = ['Identity', 'Purpose', 'Win In Life', 'Discipline', 'Clarity', 'Results'];

export default function CTA() {
  return (
    <section className={styles.cta} id="cta">
      <Marquee items={MARQUEE_ITEMS} speed={12} />

      <div className={styles.inner}>
        <Reveal>
          <p className="label" style={{ textAlign: 'center', marginBottom: 40 }}>
            THE INVITATION
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <h2 className={styles.heading}>
            <span className={styles.h2Bold}>Stop existing.</span>
            <span className={styles.h2Italic}>Start winning.</span>
          </h2>
        </Reveal>

        <Reveal delay={0.22}>
          <p className={styles.sub}>
            You were not made to just survive. You were made to win.
          </p>
        </Reveal>

        <Reveal delay={0.34}>
          <div className={styles.actions}>
            <a href="https://cheripic.com/" className={styles.btnPrimary}>JOIN CHERIPIC →</a>
            <a href="https://www.arkxpert.com/" className={styles.btnSecondary}>FOLLOW @CAVEXPERT →</a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
