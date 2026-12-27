import { useCallback, useEffect, useState } from 'react';
import Modal from './Modal';
import styles from './ComingSoonPopup.module.css';

const EVENT_NAME = 'cx:coming-soon';

/**
 * Open the "Coming soon" popup from anywhere (navbar, cards, footer…).
 *   openComingSoon({ name: 'Ark Audio', symbol: '♪', message: '…' })
 */
export function openComingSoon(detail) {
  window.dispatchEvent(new CustomEvent(EVENT_NAME, { detail }));
}

/** Click handler for links that point to a not-yet-launched product. */
export function comingSoonClick(detail) {
  return (e) => {
    e.preventDefault();
    openComingSoon(detail);
  };
}

/** Mount once (in App). Listens for openComingSoon() calls. */
export default function ComingSoonPopup() {
  const [product, setProduct] = useState(null);
  const close = useCallback(() => setProduct(null), []);

  useEffect(() => {
    const onOpen = (e) => setProduct(e.detail || {});
    window.addEventListener(EVENT_NAME, onOpen);
    return () => window.removeEventListener(EVENT_NAME, onOpen);
  }, []);

  const name = product?.name || 'This platform';

  return (
    <Modal
      open={product !== null}
      onClose={close}
      ariaLabel={`${name} — coming soon`}
      className={styles.dialog}
    >
      <div className={styles.body}>
        {product?.symbol && (
          <span className={styles.symbol} aria-hidden="true">{product.symbol}</span>
        )}
        <p className={styles.label}>{name.toUpperCase()}</p>
        <h2 className={styles.heading}>
          Coming <em>soon.</em>
        </h2>
        <span className={styles.divider} aria-hidden="true" />
        <p className={styles.message}>
          {product?.message ||
            `We're putting the finishing touches on ${name}. Check back soon.`}
        </p>
        <button type="button" className={styles.button} onClick={close}>
          Got it
        </button>
      </div>
    </Modal>
  );
}
