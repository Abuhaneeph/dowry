import { useState } from 'react'
import PricingCard from './components/PricingCard'
import FAQ from './components/FAQ'
import { cleanupPlans } from './data/pricing'
import styles from './App.module.css'

const GRADIENT = 'linear-gradient(135deg, #0ea5e9 0%, #6366f1 55%, #4f46e5 100%)'

const BroomIcon = (
  <svg viewBox="0 0 24 24" fill="none" width="20" height="20">
    <path d="M14 3l-4 9" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" />
    <path d="M6 12h9l2 9H4l2-9z" fill="rgba(255,255,255,0.25)" stroke="#fff" strokeWidth="1.6" strokeLinejoin="round" />
    <path d="M9 15v6M12.5 15v6" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" />
  </svg>
)

const BILLING = [
  { key: 'monthly', label: 'Monthly' },
  { key: 'yearly', label: 'Yearly · 2 months free' },
]

export default function App() {
  const [billing, setBilling] = useState('monthly')

  return (
    <div className={styles.page}>
      {/* Navbar */}
      <nav className={styles.nav} style={{ background: GRADIENT }}>
        <div className={styles.navInner}>
          <span className={styles.logo}>
            <svg viewBox="0 0 32 32" fill="none" width="28" height="28">
              <rect width="32" height="32" rx="8" fill="rgba(255,255,255,0.2)" />
              <path d="M8 22L14 10l4 8 3-5 5 9" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Nexora
          </span>
          <div className={styles.navLinks}>
            <a href="#" className={styles.navLink}>Docs</a>
            <a href="#" className={styles.navLink}>Blog</a>
            <a href="#contact" className={styles.navLink}>Contact</a>
            <a href="#" className={styles.navCta}>Sign in</a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <header className={styles.hero} style={{ background: GRADIENT }}>
        <div className={styles.heroInner}>
          <div className={styles.eyebrow}>Automated document cleanup</div>
          <h1 className={styles.heroTitle}>
            Stop generated files from filling your servers
          </h1>
          <p className={styles.heroSub}>
            Reports, invoices, exports, PDFs and temp files cleaned up automatically on your schedule. Pick a plan that fits your servers.
          </p>

          {/* Billing toggle */}
          <div className={styles.toggle}>
            {BILLING.map((b) => (
              <button
                key={b.key}
                className={`${styles.toggleBtn} ${billing === b.key ? styles.toggleActive : ''}`}
                onClick={() => setBilling(b.key)}
              >
                {b.label}
              </button>
            ))}
          </div>
        </div>

        {/* Wave divider */}
        <div className={styles.wave}>
          <svg viewBox="0 0 1440 80" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0,40 C360,80 1080,0 1440,40 L1440,80 L0,80 Z" fill="#f8fafc" />
          </svg>
        </div>
      </header>

      {/* Tagline */}
      <div className={styles.taglineRow}>
        <span className={styles.taglinePill} style={{ background: GRADIENT }}>
          {BroomIcon}
          Auto-Clean
        </span>
        <p className={styles.taglineText}>
          Set retention rules once. We find, archive and delete old generated documents for you.
        </p>
      </div>

      {/* Pricing grid */}
      <section className={styles.grid}>
        {cleanupPlans.map((plan) => (
          <PricingCard key={plan.name} plan={plan} billing={billing} />
        ))}
      </section>

      {/* Trust bar */}
      <div className={styles.trustBar}>
        <TrustItem icon="🧹" label="Scheduled & real-time cleanup" />
        <TrustItem icon="👀" label="Dry-run before delete" />
        <TrustItem icon="📦" label="Archive before removal" />
        <TrustItem icon="📜" label="Full audit trail" />
      </div>

      {/* FAQ */}
      <FAQ />

      {/* Contact section */}
      <section id="contact" className={styles.contact}>
        <div className={styles.contactInner}>
          <div className={styles.contactIcon}>
            <svg viewBox="0 0 40 40" fill="none" width="40" height="40">
              <rect width="40" height="40" rx="12" fill="#eef2ff" />
              <path d="M10 14a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H12a2 2 0 0 1-2-2V14z" stroke="#4f46e5" strokeWidth="1.8" />
              <path d="M10 14l10 9 10-9" stroke="#4f46e5" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <h2 className={styles.contactTitle}>Get in touch</h2>
          <p className={styles.contactSub}>
            Ready to subscribe or need help setting up cleanup rules for your servers? Send us an email and our team will get back to you within 24 hours.
          </p>
          <a href="mailto:info@nexora.app" className={styles.contactEmail}>
            info@nexora.app
          </a>
        </div>
      </section>

      {/* CTA banner */}
      <section className={styles.ctaBanner} style={{ background: GRADIENT }}>
        <h2 className={styles.ctaTitle}>Free up disk space automatically</h2>
        <p className={styles.ctaSub}>
          Install the lightweight agent, set your retention rules, and let Auto-Clean handle the rest. Try any plan free for 14 days.
        </p>
        <div className={styles.ctaBtns}>
          <a href="#contact" className={styles.ctaBtnPrimary}>Start 14-day free trial</a>
          <a href="#" className={styles.ctaBtnSecondary}>Read setup guide</a>
        </div>
      </section>

      <footer className={styles.footer}>
        <p>© {new Date().getFullYear()} Nexora. All rights reserved.</p>
      </footer>
    </div>
  )
}

function TrustItem({ icon, label }) {
  return (
    <div className={styles.trustItem}>
      <span>{icon}</span>
      <span>{label}</span>
    </div>
  )
}
