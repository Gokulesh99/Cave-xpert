import Reveal from './Reveal';
import styles from './Stats.module.css';

const STATS = [
  { value: '3',  label: 'PLATFORMS IN ECOSYSTEM' },
  { value: '1',  label: 'MISSION — TRANSFORM LIVES' },
  { value: '∞',  label: 'LIVES TO BE IMPACTED' },
  { value: '0',  label: 'LIMITS ON WHAT\'S POSSIBLE' },
];

export default function Stats() {
  return (
    <section className={styles.stats}>
      <div className={styles.grid}>
        {STATS.map(({ value, label }, i) => (
          <Reveal key={label} delay={i * 0.1}>
            <div className={styles.item}>
              <span className={styles.value}>{value}</span>
              <span className={`label ${styles.label}`}>{label}</span>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
