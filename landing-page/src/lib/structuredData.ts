import { faqItems } from '../data/faq'
import {
  AUTHOR_URL,
  GHCR_PACKAGE_URL,
  HARLO_URL,
  REPO_URL,
  SITE_URL,
  UPDATED_DATE,
  latestRow,
  toolchain,
} from './site'

export function buildStructuredData() {
  const pinnedVersions = toolchain.rows.map((row) => row.typst).join(', ')

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        '@id': `${SITE_URL}/#software`,
        name: 'Typst Dev Container',
        alternateName: ['Typst + Pandoc Dev Container', 'Typst Docker Image'],
        description: `Prebuilt multi-arch (linux/amd64, linux/arm64) debian:trixie-slim Docker image and OCI Dev Container template bundling pinned Typst (${pinnedVersions}) and Pandoc (${latestRow.pandoc}), plus an optional :rust variant (Rust ${latestRow.rust}) and zero-config Tinymist LSP for VS Code and GitHub Codespaces.`,
        applicationCategory: 'DeveloperApplication',
        applicationSubCategory: 'Dev Container & Document Build Toolchain',
        operatingSystem: 'Linux (amd64, arm64), macOS (Apple Silicon & Intel via Docker), Windows (Docker Desktop / WSL 2), GitHub Codespaces',
        softwareVersion: latestRow.typst,
        releaseNotes: `Typst ${pinnedVersions}; Pandoc ${latestRow.pandoc}; debian:trixie-slim (~132–135 MB compressed) and rust:${latestRow.rust} (:rust variant); OCI Dev Container template v${toolchain.templateVersion}.`,
        url: `${SITE_URL}/`,
        downloadUrl: GHCR_PACKAGE_URL,
        installUrl: `${SITE_URL}/#quick-start`,
        codeRepository: REPO_URL,
        license: `${REPO_URL}/blob/main/LICENSE`,
        isAccessibleForFree: true,
        dateModified: UPDATED_DATE,
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
        author: {
          '@type': 'Person',
          name: 'Solomon Wakhungu',
          url: HARLO_URL,
          sameAs: [AUTHOR_URL, HARLO_URL],
        },
        sameAs: [REPO_URL, GHCR_PACKAGE_URL, HARLO_URL],
        keywords: ['Typst', 'Pandoc', 'Tinymist', 'Dev Container', 'Docker', 'OCI', 'multi-arch'].join(', '),
      },
      {
        '@type': 'FAQPage',
        '@id': `${SITE_URL}/#faq`,
        mainEntity: faqItems.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.plainAnswer,
          },
        })),
      },
    ],
  }
}
