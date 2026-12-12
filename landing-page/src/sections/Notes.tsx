import { ChevronDownIcon } from '@primer/octicons-react'

import { PageSection } from '../components/Layout'
import { faqItems } from '../data/faq'
import styles from '../page.module.css'

export function Notes() {
  return (
    <PageSection
      id="faq"
      title="FAQ & troubleshooting"
      intro="Common questions on choosing Typst Dev Container over LaTeX Docker images, Overleaf, or manual installs, plus image sizing and version pinning."
      alt
    >
      <div className={styles.faq}>
        {faqItems.map((item) => (
          <details key={item.question} className={styles.faqItem}>
            <summary>
              <span>{item.question}</span>
              <ChevronDownIcon size={16} aria-hidden />
            </summary>
            <p>{item.answer}</p>
          </details>
        ))}
      </div>
    </PageSection>
  )
}
