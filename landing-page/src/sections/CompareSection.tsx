import { Heading } from '@primer/react-brand'

import { CodeBlock, InlineCode } from '../components/CodeBlock'
import { Body, PageSection, Split } from '../components/Layout'
import { IMAGE, latestRow, toolchain } from '../lib/site'
import styles from '../page.module.css'

const pinnedTypstTags = toolchain.rows.map((row) => row.typst).join(', ')

const comparisonRows = [
  {
    feature: 'Cost & license',
    typstDevContainer: '$0 / Free / MIT open source',
    texLive: '$0 / Free / Open source',
    overleaf: 'Freemium SaaS (paid tiers for extra collab & compile limits)',
    localManual: '$0 / Free / Open source tools',
    officialTypst: '$0 / Free / Apache-2.0',
  },
  {
    feature: 'Footprint & setup',
    typstDevContainer: `~132–135 MB compressed (debian:trixie-slim); optional :rust (~624–667 MB)`,
    texLive: 'Multi-GB full TeX Live images; slow initial pulls in CI',
    overleaf: 'No container pull; browser-based cloud workspace',
    localManual: 'Host installs via Homebrew or Cargo per machine',
    officialTypst: 'Minimal binary-only Typst image (smallest CI footprint)',
  },
  {
    feature: 'Reproducible CI + local builds',
    typstDevContainer: `${toolchain.rows.length} pinned Typst tags (${pinnedTypstTags}) + Pandoc ${latestRow.pandoc}`,
    texLive: 'Pinned yearly TeX Live snapshots',
    overleaf: 'Tied to Overleaf-hosted TeX Live release',
    localManual: 'Prone to version drift across macOS, Linux, Windows, and CI',
    officialTypst: 'Pinned official Typst CLI version tags',
  },
  {
    feature: 'Pandoc + Tinymist LSP',
    typstDevContainer: `Pandoc ${latestRow.pandoc} preinstalled + zero-config Tinymist LSP Dev Container template`,
    texLive: 'Requires custom Dockerfile for Pandoc and LaTeX editor setup',
    overleaf: 'Built-in LaTeX browser editor; no native Typst/Pandoc CLI container',
    localManual: 'Install and configure Typst, Pandoc, and Tinymist manually on each host',
    officialTypst: 'Typst CLI binary only — no Pandoc, no git, no Dev Container template',
  },
  {
    feature: 'Offline & local privacy',
    typstDevContainer: '100% local & offline with Docker; optional GitHub Codespaces',
    texLive: '100% local & offline with Docker',
    overleaf: 'Cloud-hosted by default (Community Edition requires self-hosting)',
    localManual: '100% local & offline',
    officialTypst: '100% local & offline with Docker',
  },
  {
    feature: 'Apple Silicon (arm64)',
    typstDevContainer: 'Native multi-arch linux/amd64 + linux/arm64',
    texLive: 'Varies by image; some TeX images remain amd64-first',
    overleaf: 'N/A (compiles on remote servers)',
    localManual: 'Native host binaries per OS/CPU',
    officialTypst: 'Multi-arch Linux images',
  },
]

const tradeoffs = [
  {
    when: 'Choose Overleaf',
    why: 'when non-technical co-authors need Google Docs–style real-time browser editing, visual review comments, and zero Git workflow.',
  },
  {
    when: 'Choose TeX Live / LaTeX Docker images',
    why: 'when a publisher, university, or journal strictly requires compiling legacy .tex files and custom .cls/.sty macros directly.',
  },
  {
    when: 'Choose official ghcr.io/typst/typst',
    why: 'when you only need a tiny scratch/binary-only Typst image in a CI compile step and do not need Pandoc, git, shell tools, or VS Code Dev Containers.',
  },
  {
    when: 'Choose local Homebrew or Cargo installs',
    why: 'when you write solo on one machine, want zero Docker overhead, and do not need identical pinned environments across teammates or CI.',
  },
]

const devcontainerSnippet = `{
  "name": "Typst + Pandoc",
  "image": "${IMAGE}:${latestRow.typst}",
  "customizations": {
    "vscode": {
      "extensions": ["myriad-dreamin.tinymist"],
      "settings": {
        "editor.formatOnSave": true,
        "tinymist.formatterMode": "typstyle"
      }
    }
  }
}`

const dockerRunSnippet = `# Compile a Typst document with a pinned version
docker run --rm -v "$PWD":/workspace \\
  ${IMAGE}:${latestRow.typst} \\
  typst compile main.typ main.pdf

# Convert Markdown or LaTeX via Pandoc in the same container
docker run --rm -v "$PWD":/workspace \\
  ${IMAGE}:${latestRow.typst} \\
  pandoc paper.tex -o paper.typ`

export function CompareSection() {
  return (
    <PageSection
      id="compare"
      title="How it compares to alternatives"
      intro="Typst Dev Container sits between minimal single-binary Docker images and heavy multi-gigabyte TeX Live setups. Here is an honest comparison with the options most teams evaluate first."
    >
      <div className={styles.tableWrap}>
        <table className={`${styles.table} ${styles.proseTable} ${styles.compareTable}`}>
          <caption className={styles.visuallyHidden}>
            Comparison of Typst Dev Container vs TeX Live Docker images, Overleaf, local Homebrew or Cargo setup, and
            official ghcr.io/typst/typst image
          </caption>
          <thead>
            <tr>
              <th scope="col">Criteria</th>
              <th scope="col">Typst Dev Container</th>
              <th scope="col">TeX Live / LaTeX Docker</th>
              <th scope="col">Overleaf</th>
              <th scope="col">Local Homebrew / Cargo</th>
              <th scope="col">Official ghcr.io/typst/typst</th>
            </tr>
          </thead>
          <tbody>
            {comparisonRows.map((row) => (
              <tr key={row.feature}>
                <th scope="row">{row.feature}</th>
                <td className={styles.compareHighlight}>{row.typstDevContainer}</td>
                <td>{row.texLive}</td>
                <td>{row.overleaf}</td>
                <td>{row.localManual}</td>
                <td>{row.officialTypst}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className={styles.block}>
        <Heading as="h3" size="subhead-large" className={styles.blockTitle}>
          When another option is a better fit
        </Heading>
        <dl className={styles.ledger}>
          {tradeoffs.map((item) => (
            <div key={item.when} className={styles.split}>
              <dt>{item.when}</dt>
              <dd>{item.why}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className={styles.block}>
        <Heading as="h3" size="subhead-large" className={styles.blockTitle}>
          Copy-paste pinned setup
        </Heading>
        <div className={styles.blockNote}>
          <Body>
            Drop <InlineCode>.devcontainer/devcontainer.json</InlineCode> into any repository for VS Code or GitHub
            Codespaces, or run the same pinned tag in CI with <InlineCode>docker run</InlineCode>.
          </Body>
        </div>
        <Split className={styles.snippetSplit}>
          <CodeBlock title=".devcontainer/devcontainer.json" lang="plain" code={devcontainerSnippet} />
          <CodeBlock title="Terminal (Docker / CI)" code={dockerRunSnippet} />
        </Split>
      </div>
    </PageSection>
  )
}
