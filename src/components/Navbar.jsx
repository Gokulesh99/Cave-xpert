import { useState, useEffect } from 'react';
import styles from './Navbar.module.css';
import { comingSoonClick } from './ComingSoonPopup';

const NAV_LINKS = [
  { label: 'ARK XPERT', href: '#platforms' },
  { label: 'CHERIPIC', href: '#cheripic' },
  { label: 'ARK AUDIO', href: '#ark-audio', comingSoon: { name: 'Ark Audio', symbol: '♪' } },
  { label: 'THE STORY', href: '#story' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}>
      <a href="#hero" className={styles.brand}>
        <img
          src="/images/logo.jpg"
          alt="Cave Xpert"
          className={styles.logoImg}
        />
        <span className={styles.brandName}>CAVE XPERT</span>
      </a>

      {/* Desktop links */}
      <ul className={styles.links}>
        {NAV_LINKS.map(({ label, href, comingSoon }) => (
          <li key={label}>
            <a
              href={href}
              className={styles.link}
              onClick={comingSoon ? comingSoonClick(comingSoon) : undefined}
            >
              {label}
            </a>
          </li>
        ))}
      </ul>

      <a href="#cta" className={styles.cta}>JOIN NOW</a>

      {/* Mobile hamburger */}
      <button
        className={styles.hamburger}
        onClick={() => setMenuOpen(v => !v)}
        aria-label="Toggle menu"
      >
        <span className={`${styles.bar} ${menuOpen ? styles.barOpen1 : ''}`} />
        <span className={`${styles.bar} ${menuOpen ? styles.barOpen2 : ''}`} />
        <span className={`${styles.bar} ${menuOpen ? styles.barOpen3 : ''}`} />
      </button>

      {/* Mobile drawer */}
      {menuOpen && (
        <div className={styles.drawer}>
          {NAV_LINKS.map(({ label, href, comingSoon }) => (
            <a
              key={label}
              href={href}
              className={styles.drawerLink}
              onClick={(e) => {
                setMenuOpen(false);
                if (comingSoon) comingSoonClick(comingSoon)(e);
              }}
            >
              {label}
            </a>
          ))}
          <a href="#cta" className={styles.drawerCta} onClick={() => setMenuOpen(false)}>
            JOIN NOW
          </a>
        </div>
      )}
    </nav>
  );
}
