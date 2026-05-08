import Reveal from './Reveal';
import styles from './Quote.module.css';

export default function Quote() {
  return (
    <section className={styles.quote}>
      <Reveal>
        <p className="label" style={{ textAlign: 'center', marginBottom: 48 }}>
          THE ECOSYSTEM
        </p>
      </Reveal>

      <Reveal delay={0.15}>
        <blockquote className={styles.blockquote}>
          "Most platforms focus on engagement.<br />
          Cave Xpert focuses on{' '}
          <em className={styles.accent}>results.</em>
          <br />
          Most companies chase trends.<br />
          Cave Xpert builds{' '}
          <em className={styles.accent}>truth-driven systems.</em>"
        </blockquote>
      </Reveal>

      <Reveal delay={0.3}>
        <p className={`label ${styles.attribution}`}>— CAVE XPERT PHILOSOPHY</p>
      </Reveal>
    </section>
  );
}
