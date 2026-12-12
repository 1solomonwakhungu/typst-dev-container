import { InlineLink } from '@primer/react-brand'

import { InlineCode } from '../components/CodeBlock'
import { Body, PageSection } from '../components/Layout'
import { GHCR_PACKAGE_URL, IMAGE, REPO_URL, TEMPLATE_ID, UPDATED_YEAR, latestRow, toolchain } from '../lib/site'
import styles from '../page.module.css'

const pinnedTypstList = toolchain.rows
  .map((row) => (row.typst === toolchain.latest ? `${row.typst} (latest, slim)` : row.typst))
  .join(', ')

const specRows = [
  {
    spec: 'Project & cost',
    value: 'Typst Dev Container — $0 / Free / Open Source (MIT License)',
    details: 'Public GHCR container image and OCI Dev Container template; no paywall, account, or cloud lock-in.',
  },
  {
    spec: 'Status & upkeep',
    value: `Updated ${UPDATED_YEAR} (weekly automated checks)`,
    details: 'GitHub Actions checks upstream Typst, Pandoc, and Rust releases every Monday and runs PR smoke tests.',
  },
  {
    spec: 'Pinned Typst versions',
    value: pinnedTypstList,
    details: '3 pinned stable Typst releases published simultaneously from official static musl Linux binaries.',
  },
  {
    spec: 'Pinned Pandoc version',
    value: `Pandoc ${latestRow.pandoc}`,
    details: 'Official Linux release binaries preinstalled for LaTeX (.tex), Markdown (.md), and Word (.docx) conversion.',
  },
  {
    spec: 'Standard base image',
    value: 'debian:trixie-slim (Debian 13)',
    details: '~132–135 MB compressed (~565–600 MB on disk); includes git, curl, and CA certificates.',
  },
  {
    spec: 'Optional Rust variant',
    value: `rust:${latestRow.rust} (:rust / :<version>-rust)`,
    details: '~624–667 MB compressed (~2.5–2.6 GB on disk); adds rustc and cargo for Typst plugins or Rust builds.',
  },
  {
    spec: 'Multi-arch platforms',
    value: 'linux/amd64 and linux/arm64 (Apple Silicon)',
    details: 'Native execution on x86_64 Linux/Windows/Intel Macs and arm64 Apple Silicon & ARM servers.',
  },
  {
    spec: 'Zero-config editor & LSP',
    value: 'Tinymist LSP (myriad-dreamin.tinymist)',
    details:
      'VS Code Dev Container & GitHub Codespaces template with typstyle format-on-save, Pandoc Assist, Rewrap, and Trailing Spaces.',
  },
  {
    spec: 'CI/CD PDF builds',
    value: 'WORKDIR /workspace + pinned immutable-intent tags',
    details: `Mount any repo to /workspace with docker run for reproducible CI/CD PDF builds across macOS, Linux, and Windows.`,
  },
  {
    spec: 'GHCR image URI',
    value: IMAGE,
    details: 'Multi-arch OCI image hosted on GitHub Container Registry (public package, no login required to pull).',
  },
  {
    spec: 'OCI Dev Container template',
    value: `${TEMPLATE_ID} (v${toolchain.templateVersion})`,
    details: 'Apply via devcontainer templates apply or VS Code Dev Containers: Add Dev Container Configuration Files.',
  },
]

export function SpecsSection() {
  return (
    <PageSection
      id="specs"
      title="Toolchain specifications"
      intro={
        <>
          <strong>Typst Dev Container</strong> is an MIT-licensed multi-arch Debian slim container image and OCI Dev
          Container template bundling Typst, Pandoc, and Tinymist. Every spec below is verified from{' '}
          <InlineLink href={`${REPO_URL}/blob/main/images/typst/docker-bake.hcl`}>docker-bake.hcl</InlineLink> and{' '}
          <InlineLink href={`${REPO_URL}/blob/main/images/typst/Dockerfile`}>Dockerfile</InlineLink> at build time.
        </>
      }
      alt
    >
      <div className={styles.tableWrap}>
        <table className={`${styles.table} ${styles.proseTable}`}>
          <caption className={styles.visuallyHidden}>
            Typst Dev Container technical specifications, pinned toolchain versions, architectures, and registry URIs
          </caption>
          <thead>
            <tr>
              <th scope="col">Specification</th>
              <th scope="col">Verified value</th>
              <th scope="col">Notes</th>
            </tr>
          </thead>
          <tbody>
            {specRows.map((row) => (
              <tr key={row.spec}>
                <th scope="row">{row.spec}</th>
                <td className={styles.specValue}>{row.value}</td>
                <td>{row.details}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className={styles.blockNote}>
        <Body>
          Browse the <InlineLink href={GHCR_PACKAGE_URL}>GHCR container package</InlineLink> or inspect the{' '}
          <InlineCode>src/typst</InlineCode> OCI template directly in the repository for VS Code Dev Containers and
          GitHub Codespaces.
        </Body>
      </div>
    </PageSection>
  )
}
