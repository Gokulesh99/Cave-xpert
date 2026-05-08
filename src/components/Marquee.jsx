import styles from './Marquee.module.css';

/**
 * Marquee — endlessly scrolling text ticker.
 *
 * Props:
 *   items  {string[]} – list of text items
 *   dark   {boolean}  – use dark (cream) variant vs light (dark bg)
 *   speed  {number}   – animation duration in seconds (default 14)
 */
export default function Marquee({ items = [], dark = false, speed = 14 }) {
  // Duplicate items so seamless loop works
  const doubled = [...items, ...items];

  return (
    <div className={`${styles.wrapper} ${dark ? styles.wrapperDark : styles.wrapperLight}`}>
      <div
        className={styles.track}
        style={{ animationDuration: `${speed}s` }}
      >
        {doubled.map((item, i) => (
          <span key={i} className={styles.item}>
            {item}
            <span className={styles.star} aria-hidden="true"> ★ </span>
          </span>
        ))}
      </div>
    </div>
  );
}
