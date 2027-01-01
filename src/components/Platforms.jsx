import Reveal from './Reveal';
import { comingSoonClick } from './ComingSoonPopup';
import styles from './Platforms.module.css';

const PLATFORMS = [
  {
    id: 'ark-xpert',
    tag: 'SPIRITUAL GROWTH',
    badge: 'FREE',
    title: 'Ark Xpert',
    desc: 'Deep spiritual transformation. Structured teachings, guided reflection, and real-life alignment with truth and identity.',
    cta: 'EXPLORE ARK XPERT',
    href: 'https://www.arkxpert.com',
    bg: 'linear-gradient(135deg, #0f0f1a 0%, #181830 100%)',
    symbol: '△',
    symbolColor: 'rgba(120, 100, 220, 0.12)',
  },
  {
    id: 'cheripic',
    tag: 'RELATIONSHIP ECOSYSTEM',
    badge: null,
    title: 'CheriPic',
    subtitle: 'Clarity Before Connection.',
    highlight: 'Prepare. Connect. Grow Together.',
    desc: 'A global relationship ecosystem designed to help you prepare for meaningful relationships, connect with verified real people, and grow together with purpose.',
    cta: 'EXPLORE CHERIPIC',
    href: 'https://cheripic.com/',
    bg: 'linear-gradient(135deg, #0d0d1e 0%, #1a0d2a 100%)',
    symbol: '○',
    symbolColor: 'rgba(160, 80, 220, 0.15)',
  },
  {
    id: 'ark-audio',
    tag: 'AUDIO LEARNING',
    badge: 'FREE',
    title: 'Ark Audio',
    desc: 'Powerful teachings brought to life through immersive audio. Carry truth with you everywhere. Grow while you move.',
    cta: 'LISTEN NOW',
    href: 'https://arkaudio.app',
    comingSoon: true,
    bg: 'linear-gradient(135deg, #0a0a0a 0%, #131313 100%)',
    symbol: '♪',
    symbolColor: 'rgba(201, 169, 110, 0.1)',
  },
];

export default function Platforms() {
  return (
    <section className={styles.platforms} id="platforms">
      <div className={styles.header}>
        <Reveal>
          <p className="label" style={{ textAlign: 'center', marginBottom: 20 }}>
            THE CAVE XPERT ECOSYSTEM
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className={styles.heading}>
            <span className={styles.h2Bold}>Three platforms.</span>
            <span className={styles.h2Italic}>One mission.</span>
          </h2>
        </Reveal>
      </div>

      <div className={styles.cards}>
        {PLATFORMS.map(({ id, tag, badge, title, subtitle, highlight, desc, cta, href, comingSoon, bg, symbol, symbolColor }, i) => (
          <Reveal key={id} delay={i * 0.12}>
            <a
              href={href}
              id={id}
              onClick={comingSoon ? comingSoonClick({ name: title, symbol }) : undefined}
              className={styles.card}
              style={{ background: bg }}
            >
              {/* Decorative symbol */}
              <span className={styles.symbol} style={{ color: symbolColor }}>
                {symbol}
              </span>

              <div className={styles.cardInner}>
                <div className={styles.tags}>
                  <span className={styles.tag}>{tag}</span>
                  {badge && <span className={styles.badge}>{badge}</span>}
                </div>

                <h3 className={styles.cardTitle}>{title}</h3>
                {subtitle && <p className={styles.cardSubtitle}>{subtitle}</p>}
                <p className={styles.cardDesc}>{desc}</p>
                {highlight && <p className={styles.cardHighlight}>{highlight}</p>}

                <span className={styles.cardCta}>{cta} →</span>
              </div>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
