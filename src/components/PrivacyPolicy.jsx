import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import styles from './PrivacyPolicy.module.css';

const SECTIONS = [
  {
    title: '1. Acceptance of Terms',
    body: `By accessing or using the Services, you agree to be legally bound by this document.
If you do not agree, you must not use the Services.`,
  },
  {
    title: '2. Eligibility',
    body: `You must be at least 18 years old to use the Services.
By using the Services, you confirm that you meet this requirement and have the legal capacity to enter into this agreement.`,
  },
  {
    title: '3. Scope of Services',
    body: `The Company provides:

• AI-powered platforms and recommendations
• Relationship, personal development, and lifestyle tools
• Educational content, courses, and digital products
• Audio-based content and experiences

All Services are provided for informational, educational, and personal development purposes only.`,
  },
  {
    title: '4. Account Responsibility',
    body: `You are responsible for:

• Maintaining the confidentiality of your account
• All activities under your account
• Providing accurate and truthful information

We reserve the right to suspend or terminate accounts at our discretion.`,
  },
  {
    title: '5. Information We Collect',
    body: `We may collect:

• Personal information (name, email, billing details)
• Technical data (IP address, device, browser, usage activity)
• User content (profiles, messages, uploads, course interactions)
• AI interaction data (inputs, outputs, behavioral signals)
• Transactional data (payments, subscriptions, purchases)`,
  },
  {
    title: '6. How We Use Information',
    body: `We use data to:

• Provide and improve Services
• Deliver AI-driven insights and recommendations
• Process payments and manage subscriptions
• Communicate updates and support
• Detect fraud, abuse, and security risks
• Comply with legal obligations`,
  },
  {
    title: '7. Data Sharing',
    body: `We do not sell personal data.

We may share data with:

• Service providers (hosting, payments, analytics)
• Operational partners
• Legal authorities when required`,
  },
  {
    title: '8. International Data Transfers',
    body: `Your data may be processed in the United States and other jurisdictions.
By using the Services, you consent to such transfers.`,
  },
  {
    title: '9. Data Retention',
    body: `We retain data only as long as necessary for business, legal, and security purposes, after which it is deleted or anonymized.`,
  },
  {
    title: '10. Data Security',
    body: `We implement commercially reasonable safeguards but do not guarantee absolute security.`,
  },
  {
    title: '11. Your Rights',
    body: `You may request access, correction, or deletion of your data by contacting:
📧 support@cavexpert.us`,
  },
  {
    title: '12. Cookies',
    body: `We use cookies and similar technologies to improve functionality and performance.
You may control cookie settings through your browser.`,
  },
  {
    title: '13. AI Disclaimer',
    body: `You acknowledge that:

• AI outputs are probabilistic and non-deterministic
• Results may be inaccurate or incomplete
• AI must not be relied upon as the sole basis for decisions

The Company disclaims all liability arising from reliance on AI-generated outputs.`,
  },
  {
    title: '14. Courses & Educational Content',
    body: `All courses, programs, and content:

• Are provided for educational purposes only
• Do not guarantee results or outcomes
• Require personal responsibility and judgment

No representations are made regarding:

• Relationship success
• Personal transformation
• Financial or life outcomes`,
  },
  {
    title: '15. No Professional Advice',
    body: `Nothing provided constitutes:

• Legal advice
• Medical advice
• Financial advice
• Psychological or therapeutic advice

You must seek qualified professionals where appropriate.`,
  },
  {
    title: '16. Payments, Subscriptions & Refunds',
    body: `• Services may be offered on a subscription or one-time basis
• Subscriptions may automatically renew unless canceled
• All payments are final and non-refundable unless required by law
• Pricing may change at any time`,
  },
  {
    title: '17. Acceptable Use',
    body: `You agree NOT to:

• Use Services unlawfully
• Harm, harass, or exploit other users
• Provide false or misleading information
• Attempt to copy, reverse engineer, or exploit the platform
• Misuse AI systems`,
  },
  {
    title: '18. User Interactions',
    body: `You acknowledge that:

• You are solely responsible for interactions with other users
• The Company does not verify or guarantee user behavior
• The Company is not liable for any disputes, harm, or damages between users`,
  },
  {
    title: '19. Intellectual Property',
    body: `All content, systems, and materials are owned by Cave Xpert Inc.

You may not:

• Copy, distribute, or reproduce content
• Resell or exploit Services
• Reverse engineer AI or systems`,
  },
  {
    title: '20. Third-Party Services',
    body: `We are not responsible for:

• Third-party platforms or vendors
• External links or services
• Any damages arising from their use`,
  },
  {
    title: '21. No Guarantees',
    body: `We do not guarantee:

• Compatibility or relationship success
• Accuracy of results or recommendations
• Any personal or business outcomes`,
  },
  {
    title: '22. No Warranty',
    body: `All Services are provided “AS IS” and “AS AVAILABLE” without warranties of any kind.`,
  },
  {
    title: '23. Limitation of Liability',
    body: `To the fullest extent permitted by law, Cave Xpert Inc. shall not be liable for:

• Indirect, incidental, or consequential damages
• Loss of data, profits, or opportunities
• Emotional, relational, or psychological harm`,
  },
  {
    title: '24. Indemnification',
    body: `You agree to indemnify and hold harmless Cave Xpert Inc. from any claims, damages, or liabilities arising from:

• Your use or misuse of the Services
• Your violation of this agreement
• Your interactions with other users
• Your reliance on AI or content`,
  },
  {
    title: '25. Termination',
    body: `We may suspend or terminate access at any time without liability.`,
  },
  {
    title: '26. Arbitration & Dispute Resolution',
    body: `All disputes shall be resolved through binding arbitration, except where prohibited by law.

You waive the right to:

• Jury trials
• Class action lawsuits`,
  },
  {
    title: '27. Governing Law',
    body: `This agreement is governed by the laws of the State of Delaware, United States.

All disputes fall under Delaware jurisdiction.`,
  },
  {
    title: '28. Changes to Terms',
    body: `We may update this document at any time.
Continued use of the Services constitutes acceptance of changes.`,
  },
  {
    title: '29. Entire Agreement',
    body: `This document constitutes the entire agreement between you and Cave Xpert Inc. regarding use of the Services.`,
  },
];

export default function PrivacyPolicy() {
  // Scroll to top on mount
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div className={styles.page}>

      {/* ── Minimal top nav ── */}
      <header className={styles.header}>
        <Link to="/" className={styles.backLink}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M10 3L5 8L10 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Back to Cave Xpert
        </Link>

        {/* <Link to="/" className={styles.logoWrap}>
          <img src="/images/logo.jpg" alt="Cave Xpert" className={styles.logoImg} />
          <span className={styles.logoName}>CAVE XPERT</span>
        </Link> */}
      </header>

      {/* ── Hero banner ── */}
      <div className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>LEGAL</p>
          <h1 className={styles.title}>Privacy Policy</h1>
          <p className={styles.meta}>
            Cave Xpert Inc. · Effective: April 24, 2026
          </p>
        </div>
      </div>


      {/* ── Intro summary ── */}
      <div className={styles.summaryBar}>
        <div className={styles.summaryInner}>

          <div className={styles.summaryItem}>
            <span className={styles.summaryIcon}>🔒</span>
            <span>This document governs your use of all platforms, websites, applications,
              and services operated by Cave Xpert Inc., including CheriPic, Ark Xpert,
              and Ark Audio.</span>
          </div>

          <div className={styles.summaryItem}>
            <span className={styles.summaryIcon}>✉️</span>
            <span>Registered Address: 131 Continental Dr, Suite 305, Newark, Delaware 19713, United States</span>
          </div>

          <div className={styles.summaryItem}>
            <span className={styles.summaryIcon}>🛡️</span>
            <span>support@cavexpert.us</span>
          </div>

        </div>
      </div>

      {/* ── Main content ── */}
      <main className={styles.main}>

        {/* Sticky table of contents (desktop) */}
        <aside className={styles.toc}>
          <p className={styles.tocLabel}>CONTENTS</p>
          <nav>
            {SECTIONS.map(({ title }) => (
              <a
                key={title}
                href={`#${title.replace(/\s+/g, '-').toLowerCase()}`}
                className={styles.tocLink}
              >
                {title}
              </a>
            ))}
          </nav>
        </aside>

        {/* Sections */}
        <article className={styles.content}>
          {SECTIONS.map(({ title, body }) => (
            <section
              key={title}
              id={title.replace(/\s+/g, '-').toLowerCase()}
              className={styles.section}
            >
              <h2 className={styles.sectionTitle}>{title}</h2>
              {body.split('\n').map((line, i) =>
                line.trim() === '' ? null : (
                  <p key={i} className={`${styles.sectionBody} ${line.startsWith('•') ? styles.bullet : ''}`}>
                    {line}
                  </p>
                )
              )}
            </section>
          ))}

        </article>
      </main>
    </div>
  );
}