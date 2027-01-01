import styles from './Footer.module.css';
import { Link } from 'react-router-dom';
import { comingSoonClick } from './ComingSoonPopup';

const PLATFORM_LINKS = [
  { label: 'ARK XPERT', href: 'https://www.arkxpert.com' },
  { label: 'CHERIPIC', href: 'https://cheripic.com/' },
  { label: 'ARK AUDIO', href: 'https://arkaudio.app', comingSoon: { name: 'Ark Audio', symbol: '♪' } },
];

const SOCIAL_LINKS = [
  { label: 'INSTAGRAM', href: 'https://www.instagram.com/cavexpert?igsh=bjE0Y2ZiZ2xobTVz&utm_source=qr' },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        {/* Brand column */}
        <div className={styles.brand}>
          <a href="#hero" className={styles.logoWrap}>
            <img
              src="/images/logo.jpg"
              alt="Cave Xpert"
              className={styles.logoImg}
            />
            <span className={styles.logoName}>CAVE XPERT INC.</span>
          </a>
          <p className={styles.tagline}>
            EMPOWERING YOU · ELEVATE · IMPACT · WIN IN LIFE
          </p>
        </div>

        {/* Links columns */}
        <nav className={styles.linksGrid} aria-label="Footer navigation">
          <div className={styles.linkGroup}>
            <p className={styles.groupLabel}>PLATFORMS</p>
            {PLATFORM_LINKS.map(({ label, href, comingSoon }) => (
              <a
                key={label}
                href={href}
                className={styles.link}
                onClick={comingSoon ? comingSoonClick(comingSoon) : undefined}
              >
                {label}
              </a>
            ))}
          </div>

          <div className={styles.linkGroup}>
            <p className={styles.groupLabel}>FOLLOW</p>
            {SOCIAL_LINKS.map(({ label, href }) => (
              <a key={label} href={href} className={styles.link}>{label}</a>
            ))}
          </div>
        </nav>
      </div>

      <div>
        <Link to="/privacy-policy" className={styles.link}>
          Privacy Policy · Disclaimer
        </Link>
      </div>

      <div className={styles.bottom}>
        <span>© {new Date().getFullYear()} Cave Xpert Inc. All rights reserved</span>
        <span className={styles.bottomRight}>WIN IN LIFE</span>
      </div>
    </footer>
  );
}