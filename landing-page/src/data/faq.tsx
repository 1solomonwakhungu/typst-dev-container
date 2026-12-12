import type { ReactNode } from 'react'

import { InlineCode } from '../components/CodeBlock'
import { IMAGE, TEMPLATE_ID, latestRow, toolchain } from '../lib/site'

export type FaqItem = {
  question: string
  /** Plain text version used verbatim in FAQPage JSON-LD. */
  plainAnswer: string
  /** Rich React version rendered in the page FAQ section. */
  answer: ReactNode
}

const pinnedTagsText = toolchain.rows.map((row) => row.typst).join(', ')
const olderPinnedTag = toolchain.rows[1]?.typst ?? latestRow.typst

export const faqItems: FaqItem[] = [
  {
    question: 'How does Typst Dev Container compare to TeX Live / LaTeX Docker images?',
    plainAnswer: `Typst Dev Container uses a debian:trixie-slim base (~132 to 135 MB compressed) with Typst ${latestRow.typst} and Pandoc ${latestRow.pandoc}, compared to multi-gigabyte TeX Live Docker images. Typst compiles documents incrementally in milliseconds and Pandoc converts existing .tex files into .typ markup. Stay with a TeX Live Docker image when a journal or publisher strictly requires compiling legacy .tex files and custom LaTeX class packages directly.`,
    answer: (
      <>
        Typst Dev Container runs on <InlineCode>debian:trixie-slim</InlineCode> (~132 to 135 MB compressed) with Typst{' '}
        {latestRow.typst} and Pandoc {latestRow.pandoc}, compared to multi-gigabyte TeX Live Docker images. Typst
        compiles incrementally in milliseconds and Pandoc helps convert existing <InlineCode>.tex</InlineCode> files
        into <InlineCode>.typ</InlineCode>. Stay with a TeX Live Docker image when a journal or publisher strictly
        requires compiling legacy <InlineCode>.tex</InlineCode> source files and custom LaTeX class packages directly.
      </>
    ),
  },
  {
    question: 'How does Typst Dev Container compare to Overleaf?',
    plainAnswer:
      'Typst Dev Container is $0, MIT-licensed open source, and runs 100% locally and offline in Docker or VS Code Dev Containers so sensitive papers never leave your machine, with Git version control and Tinymist LSP live preview. For browser editing without local Docker, it also launches in GitHub Codespaces. Overleaf is still a better choice when non-technical co-authors need real-time browser co-editing and visual comment threads without Git.',
    answer: (
      <>
        Typst Dev Container is $0, MIT-licensed open source, and runs 100% locally and offline in Docker or VS Code Dev
        Containers so sensitive manuscripts stay on your machine, paired with Git and the{' '}
        <InlineCode>myriad-dreamin.tinymist</InlineCode> language server. If you want zero-install browser editing, you
        can open it in GitHub Codespaces. Overleaf is still a better fit when non-technical co-authors need real-time
        browser co-editing and visual comment threads without Git.
      </>
    ),
  },
  {
    question: 'Why use this instead of the official ghcr.io/typst/typst minimal image?',
    plainAnswer: `The official ghcr.io/typst/typst image ships a minimal Typst-only binary, which is ideal for bare-bones CI compile steps that only run typst compile. Typst Dev Container builds on debian:trixie-slim with Pandoc ${latestRow.pandoc}, git, curl, CA certificates, an optional :rust variant (Rust ${latestRow.rust}), and a published OCI Dev Container template (${TEMPLATE_ID}) that preconfigures Tinymist LSP in VS Code and GitHub Codespaces.`,
    answer: (
      <>
        The official <InlineCode>ghcr.io/typst/typst</InlineCode> image is a minimal Typst-only binary image—great for
        bare-bones CI jobs that only invoke <InlineCode>typst compile</InlineCode>. Typst Dev Container adds Pandoc{' '}
        {latestRow.pandoc}, <InlineCode>git</InlineCode>, <InlineCode>curl</InlineCode>, shell tooling on{' '}
        <InlineCode>debian:trixie-slim</InlineCode>, an optional <InlineCode>:rust</InlineCode> variant (Rust{' '}
        {latestRow.rust}), and the published OCI Dev Container template (<InlineCode>{TEMPLATE_ID}</InlineCode>) with
        zero-config Tinymist LSP for VS Code and GitHub Codespaces.
      </>
    ),
  },
  {
    question: 'Why use a Dev Container instead of installing Typst and Pandoc locally via Homebrew or Cargo?',
    plainAnswer: `Local Homebrew or Cargo installs are convenient for solo writing on a single machine, but versions drift across macOS, Linux, Windows, and CI runners. Typst Dev Container pins three Typst releases simultaneously (${pinnedTagsText}) alongside Pandoc ${latestRow.pandoc} in a multi-arch container so every teammate and CI pipeline produces identical PDFs. Use local Homebrew or Cargo if you work alone on one computer and want zero Docker overhead.`,
    answer: (
      <>
        Local Homebrew or Cargo installs are convenient for solo writing on one machine, but tool versions drift across
        macOS, Linux, Windows, and CI runners. Typst Dev Container pins three Typst releases simultaneously (
        {pinnedTagsText}) alongside Pandoc {latestRow.pandoc} in a multi-arch container so every teammate and CI job
        produces identical PDFs. Choose local Homebrew or Cargo if you work solo on one machine and want zero Docker
        overhead.
      </>
    ),
  },
  {
    question: 'How big is the first pull?',
    plainAnswer:
      'About 132 to 135 MB compressed on the default debian:trixie-slim image (roughly 565 to 600 MB on disk), depending on architecture (linux/amd64 vs linux/arm64). The optional :rust variant is roughly 624 to 667 MB compressed (about 2.5 to 2.6 GB on disk). Later starts reuse the local image cache.',
    answer: (
      <>
        About 132 to 135 MB compressed on the default <InlineCode>debian:trixie-slim</InlineCode> image (roughly 565 to
        600 MB on disk), depending on the platform (<InlineCode>linux/amd64</InlineCode> vs{' '}
        <InlineCode>linux/arm64</InlineCode>). The optional <InlineCode>:rust</InlineCode> variant is roughly 624 to
        667 MB compressed (about 2.5 to 2.6 GB on disk). Later starts reuse the cached image.
      </>
    ),
  },
  {
    question: 'When should I use the :rust variant?',
    plainAnswer: `Use the default slim tags (:latest, :slim, :<version>) for everyday Typst and Pandoc document builds. Switch to :rust or :<version>-rust (currently Rust ${latestRow.rust}) if you need rustc, cargo, or C/Rust build tools for Typst plugins or Rust projects alongside your documents.`,
    answer: (
      <>
        Use the default slim tags (<InlineCode>:latest</InlineCode>, <InlineCode>:slim</InlineCode>,{' '}
        <InlineCode>:&lt;version&gt;</InlineCode>) for everyday Typst and Pandoc document builds. Switch to{' '}
        <InlineCode>:rust</InlineCode> or <InlineCode>:&lt;version&gt;-rust</InlineCode> (currently Rust{' '}
        {latestRow.rust}) if you need <InlineCode>rustc</InlineCode>, <InlineCode>cargo</InlineCode>, or C/Rust build
        tools for Typst plugins or Rust projects alongside your documents.
      </>
    ),
  },
  {
    question: 'How do I pin a Typst version for reproducible CI/CD PDF builds?',
    plainAnswer: `Use a numbered tag such as ${IMAGE}:${olderPinnedTag} (or ${IMAGE}:${olderPinnedTag}-rust for the Rust variant) instead of :latest. With the OCI Dev Container template, pass the typstVersion option. If :latest changes how a document builds, reproduce with a numbered tag first.`,
    answer: (
      <>
        Use a numbered tag such as <InlineCode>{`${IMAGE}:${olderPinnedTag}`}</InlineCode> (or{' '}
        <InlineCode>{`${IMAGE}:${olderPinnedTag}-rust`}</InlineCode> for the Rust variant) instead of{' '}
        <InlineCode>:latest</InlineCode>. With the template, set the <InlineCode>typstVersion</InlineCode> option. If{' '}
        <InlineCode>latest</InlineCode> changes how a document builds, reproduce with a numbered tag first.
      </>
    ),
  },
  {
    question: 'Does it work natively on Apple Silicon (arm64), macOS, Linux, and Windows?',
    plainAnswer:
      'Yes. Every tag is published as a multi-arch manifest for linux/amd64 and linux/arm64, so Apple Silicon Macs and ARM64 Linux servers run it natively without emulation. It works locally via Docker Desktop, WSL 2, or Docker Engine, or with no local Docker at all on GitHub Codespaces.',
    answer: (
      <>
        Yes. Every tag is published as a multi-arch manifest for <InlineCode>linux/amd64</InlineCode> and{' '}
        <InlineCode>linux/arm64</InlineCode>, so Apple Silicon Macs and ARM64 Linux machines run it natively without
        emulation. Use Docker Desktop, WSL 2, or Docker Engine locally, or run with no local Docker in GitHub
        Codespaces.
      </>
    ),
  },
  {
    question: 'Which user does the container run as?',
    plainAnswer:
      'The Dev Container template runs as root by default. Remove the "remoteUser": "root" line from .devcontainer/devcontainer.json if you prefer a non-root user.',
    answer: (
      <>
        <InlineCode>root</InlineCode>. Remove the <InlineCode>remoteUser</InlineCode> line from{' '}
        <InlineCode>.devcontainer/devcontainer.json</InlineCode> if you need a different user.
      </>
    ),
  },
  {
    question: 'The container fails to start or typst / pandoc is not found. What should I check?',
    plainAnswer: `First confirm Docker is running and test pulling directly with docker pull ${IMAGE}:latest. If typst or pandoc is not found in the terminal, check that the bottom-left corner of VS Code says Dev Container rather than running on the host, and reopen the workspace in the container. Check the VS Code Remote output panel for detailed startup logs.`,
    answer: (
      <>
        Confirm Docker is running and has free disk space, then test pulling directly with{' '}
        <InlineCode>{`docker pull ${IMAGE}:latest`}</InlineCode>. If <InlineCode>typst</InlineCode> or{' '}
        <InlineCode>pandoc</InlineCode> is not found in the terminal, check that the bottom-left corner of VS Code says{' '}
        <strong>Dev Container</strong> and run <InlineCode>Dev Containers: Reopen in Container</InlineCode>. The Remote
        output panel in VS Code has the detailed startup log.
      </>
    ),
  },
]
