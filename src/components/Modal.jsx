import { useEffect, useRef } from 'react';
import styles from './Modal.module.css';

/**
 * Shared modal shell: dimmed overlay, close (×) button, Esc / outside-click to close,
 * page scroll lock and focus on open.
 *
 * Props:
 *   open       {boolean}
 *   onClose    {() => void}
 *   ariaLabel  {string}
 *   className  {string}  – extra class for the dialog box (e.g. width)
 */
export default function Modal({ open, onClose, ariaLabel, className = '', children }) {
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (!open) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div
        className={`${styles.dialog} ${className}`}
        role="dialog"
        aria-modal="true"
        aria-label={ariaLabel}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          ref={closeBtnRef}
          type="button"
          className={styles.close}
          onClick={onClose}
          aria-label="Close"
        >
          ×
        </button>
        {children}
      </div>
    </div>
  );
}
