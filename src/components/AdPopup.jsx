import { useCallback, useEffect, useState } from 'react';
import Modal from './Modal';
import styles from './AdPopup.module.css';

/* ── Ad configuration — edit these to change the advertisement ── */
const AD_CONFIG = {
  link: 'https://www.amazon.com/Relationship-Intelligence-Cockpit-Navigating-Relationships/dp/B0HSBVTSCC',
  image: '/images/relationship-intelligence-ad.jpg',
  alt: 'Relationship Intelligence by Shane Goodgie — a new perspective on relationships. Available on Amazon.',
  buttonText: 'Buy on Amazon',
  delayMs: 3000,                           // wait after page load before showing the popup
  cooldownMs: 2 * 60 * 1000,               // minimum gap between two displays (2 minutes)
  storageKey: 'cx_ad_relationship_intel_last_shown', // change to show a new ad immediately
};

function getLastShown() {
  try {
    return Number(localStorage.getItem(AD_CONFIG.storageKey)) || 0;
  } catch {
    return 0; // storage unavailable (e.g. private mode) — treat as never shown
  }
}

function setLastShown(time) {
  try {
    localStorage.setItem(AD_CONFIG.storageKey, String(time));
  } catch {
    /* ignore */
  }
}

export default function AdPopup() {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);

  // On page load only: show the ad if the cooldown since the last display has passed.
  // No repeating timer — an open page never re-shows the ad on its own.
  useEffect(() => {
    if (Date.now() - getLastShown() < AD_CONFIG.cooldownMs) return;

    const timer = setTimeout(() => {
      // Re-check in case another tab displayed it during the delay
      if (Date.now() - getLastShown() < AD_CONFIG.cooldownMs) return;
      setLastShown(Date.now());
      setOpen(true);
    }, AD_CONFIG.delayMs);

    return () => clearTimeout(timer);
  }, []);

  return (
    <Modal
      open={open}
      onClose={close}
      ariaLabel="Relationship Intelligence — available on Amazon"
    >
      <a
        href={AD_CONFIG.link}
        target="_blank"
        rel="noopener noreferrer"
        className={styles.imageLink}
      >
        <img src={AD_CONFIG.image} alt={AD_CONFIG.alt} className={styles.image} />
      </a>

      <div className={styles.footer}>
        <a
          href={AD_CONFIG.link}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.cta}
        >
          {AD_CONFIG.buttonText}
        </a>
        <button type="button" className={styles.dismiss} onClick={close}>
          Maybe later
        </button>
      </div>
    </Modal>
  );
}
