import styles from './Footer.module.css'

interface FooterProps {
  data?: {
    corporateData?: {
      legalDisclaimer?: string
      // Other fields exist but we only need disclaimer here
    }
    socialLinks?: Array<{ label: string; url: string }>
  }
}

export default function Footer({ data }: FooterProps) {
  return (
    <footer className={styles.footer} aria-label="Site Footer">
      <div className={styles.inner}>
        <p className={styles.copy}>
          <span>&copy; 2026 LET LOGISTICS INTERNATIONAL LLC. All Rights Reserved.</span>
          <span className={styles.sep} aria-hidden="true">|</span>
          <a href="/privacy" className={styles.link} aria-label="Read our Privacy Policy">
            Privacy Policy
          </a>
          <span className={styles.sep} aria-hidden="true">|</span>
          <a href="/terms" className={styles.link} aria-label="Read our Terms of Service">
            Terms of Service
          </a>
          {data?.socialLinks && data.socialLinks.length > 0 && (
            data.socialLinks.map((link, i) => (
              <span key={i} className={styles.socialItem}>
                <span className={styles.sep} aria-hidden="true">|</span>
                <a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.link}
                  aria-label={`Visit LET on ${link.label}`}
                >
                  {link.label}
                </a>
              </span>
            ))
          )}
        </p>
      </div>
    </footer>
  )
}
