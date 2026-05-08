import Reveal from './Reveal';
import Marquee from './Marquee';
import styles from './Philosophy.module.css';

const PILLARS = [
  {
    num: '01',
    title: 'Clarity',
    body: 'Clarity creates confidence. When a person gains real clarity their entire life shifts. We remove confusion and replace it with direction.',
  },
  {
    num: '02',
    title: 'Identity',
    body: 'You cannot build a life you love without knowing who you are. We help you discover and own your real identity — not the one handed to you.',
  },
  {
    num: '03',
    title: 'Results',
    body: 'Confidence creates action. Action creates results. We give you a path — from self to relationships to purpose to winning in life.',
  },
];

const MARQUEE_ITEMS = ['Identity', 'Purpose', 'Win In Life', 'Discipline', 'Clarity', 'Results'];

export default function Philosophy() {
  return (
    <section className={styles.philosophy}>
      <div className={styles.inner}>
        <Reveal>
          <p className="label label--dark">WHAT WE BELIEVE</p>
        </Reveal>

        <Reveal delay={0.1}>
          <h2 className={styles.heading}>
            <span className={styles.h2Bold}>The Cave Xpert</span>
            <span className={styles.h2Italic}>Philosophy</span>
          </h2>
        </Reveal>

        <div className={styles.pillars}>
          {PILLARS.map(({ num, title, body }, i) => (
            <Reveal key={num} delay={i * 0.12}>
              <article className={styles.pillar}>
                <span className={styles.pillarNum}>{num}</span>
                <div className={styles.pillarDash} />
                <h3 className={styles.pillarTitle}>{title}</h3>
                <p className={styles.pillarBody}>{body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Scrolling ticker */}
      <Marquee items={MARQUEE_ITEMS} dark />
    </section>
  );
}
