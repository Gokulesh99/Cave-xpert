import Reveal from './Reveal';
import styles from './Story.module.css';

const PARAGRAPHS = [
  "Shane Goodgie's journey is one of resilience, discipline, and unwavering faith. Raised by his grandparents in St. Vincent and the Grenadines, he learned early that true strength comes not from motivation — but from deep-rooted discipline.",
  "From completing flight school in record time to navigating the skies above Dubai, Shane's life is proof that clarity creates confidence, and confidence creates results. Cave Xpert Inc. is not just a company — it is a movement born from lived experience.",
  "Today, as a commercial pilot and founder, Shane is building a global ecosystem that empowers millions to stop existing — and start winning.",
];

export default function Story() {
  return (
    <section className={styles.story} id="story">
      <div className={styles.inner}>
        {/* Left — text */}
        <div className={styles.textCol}>
          <Reveal>
            <p className="label">THE STORY</p>
          </Reveal>

          <Reveal delay={0.1}>
            <h2 className={styles.heading}>
              <span className={styles.h2Bold}>Born in St. Vincent.</span>
              <span className={styles.h2Italic}>Building for the world.</span>
            </h2>
          </Reveal>

          <div className={styles.paras}>
            {PARAGRAPHS.map((p, i) => (
              <Reveal key={i} delay={0.15 + i * 0.12}>
                <p className={styles.para}>{p}</p>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Right — portrait */}
        <Reveal delay={0.3} className={styles.imageCol}>
          <div className={styles.portraitWrap}>
            <img
              src="/images/founder.jpg"
              alt="Shane Goodgie"
              className={styles.portrait}
            />
            <div className={styles.portraitCaption}>
              <span className={styles.captionName}>Shane Goodgie</span>
              <span className="label">PILOT · FOUNDER · CAVE XPERT INC.</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
