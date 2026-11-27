import { useState } from 'react'
import styles from './FAQ.module.css'

const items = [
  {
    q: 'What kind of files does Auto-Clean remove?',
    a: 'Any documents your application generates on the server — PDFs, reports, invoices, Excel/CSV exports, images, logs and temp files. You choose the folders, file types and retention period; nothing outside your rules is touched.',
  },
  {
    q: 'How do I make sure important files are not deleted?',
    a: 'Every plan supports excluded folders and protected file patterns. Pro and above also include a dry-run preview, so you can see exactly what will be removed before a cleanup runs, and can archive files to S3 or other cloud storage before deletion.',
  },
  {
    q: 'Can I recover a file after it has been cleaned up?',
    a: 'On Business and Enterprise, deleted files can be restored for 7 days. On Pro, files archived to your cloud storage can be restored at any time.',
  },
  {
    q: 'Can I switch plans or cancel at any time?',
    a: 'Yes. Upgrades take effect immediately and are prorated. Downgrades and cancellations apply at the end of your current billing period.',
  },
  {
    q: 'How does the Lifetime plan work?',
    a: 'You pay once and get Auto-Clean for up to 10 servers for as long as the product exists, including all future updates. There are no monthly or yearly renewals.',
  },
  {
    q: 'Is there a free trial?',
    a: 'Yes. Every plan comes with a 14-day free trial, no credit card required.',
  },
  {
    q: 'How do I get an Enterprise quote?',
    a: 'Click "Contact Sales" on the Enterprise card or email us. Our team responds within one business day.',
  },
]

function Item({ q, a }) {
  const [open, setOpen] = useState(false)

  return (
    <div className={`${styles.item} ${open ? styles.open : ''}`}>
      <button className={styles.question} onClick={() => setOpen((v) => !v)} aria-expanded={open}>
        <span>{q}</span>
        <svg className={styles.chevron} viewBox="0 0 24 24" fill="none">
          <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      {open && <p className={styles.answer}>{a}</p>}
    </div>
  )
}

export default function FAQ() {
  return (
    <section className={styles.section}>
      <h2 className={styles.title}>Frequently asked questions</h2>
      <div className={styles.list}>
        {items.map((item) => (
          <Item key={item.q} {...item} />
        ))}
      </div>
    </section>
  )
}
