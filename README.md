# Typst Dev Container (Typst + Pandoc)

[![Open in GitHub Codespaces](https://github.com/codespaces/badge.svg)](https://codespaces.new/1solomonwakhungu/typst-dev-container)
[![Build & Publish](https://github.com/1solomonwakhungu/typst-dev-container/actions/workflows/containers.yaml/badge.svg)](https://github.com/1solomonwakhungu/typst-dev-container/actions/workflows/containers.yaml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)
[![skills.sh](https://skills.sh/b/1solomonwakhungu/typst-dev-container)](https://skills.sh/1solomonwakhungu/typst-dev-container)

**Typst Dev Container** is a free, MIT-licensed multi-architecture (`linux/amd64` and `linux/arm64` Apple Silicon) Docker image and OCI Dev Container template bundling pinned Typst, Pandoc, and Tinymist on `debian:trixie-slim` (~132–135 MB compressed), with an optional `:rust` variant.

Use it as a fast, reproducible Typst and Pandoc toolchain in VS Code Dev Containers, GitHub Codespaces, or plain Docker and CI/CD pipelines so every PDF build stays identical across macOS, Linux, Windows, and CI.

[Documentation & Spec Matrix (`typst.harlo.dev`)](https://typst.harlo.dev) · [Container Image (`ghcr.io`)](https://github.com/1solomonwakhungu/typst-dev-container/pkgs/container/typst-dev-container%2Ftypst) · [Dev Container Template](./src/typst/README.md) · [Made by harlo.dev](https://harlo.dev)

![Typst Dev Container in VS Code with Tinymist live preview](./assets/header.png "Typst document editing and live preview inside VS Code")

---

## Specifications & Pinned Toolchain

| Specification | Verified Value | Details |
|---|---|---|
| **Cost & License** | `$0` / Free / Open Source ([MIT](./LICENSE)) | Public GHCR image & OCI template; no paywall or cloud lock-in |
| **Pinned Typst Versions** | 3 stable releases (`latest`, `slim`, `:<version>`) | Published simultaneously from official static musl Linux binaries (see pinned list below) |
| **Pinned Pandoc Version** | Preinstalled Linux release binary | Converts between LaTeX (`.tex`), Markdown (`.md`), Word (`.docx`), and Typst (see pinned version below) |
| **Standard Base Image** | `debian:trixie-slim` (Debian 13) | ~132–135 MB compressed (~565–600 MB on disk) with `git`, `curl`, and CA certificates |
| **Optional Rust Variant** | `:rust`, `:<version>-rust` | ~624–667 MB compressed (~2.5–2.6 GB on disk); adds `rustc` and `cargo` for Typst plugins or Rust builds |
| **Architectures (Multi-Arch)** | `linux/amd64` and `linux/arm64` | Native execution on x86_64 Linux/Windows/Intel Macs and Apple Silicon / ARM64 servers |
| **Zero-Config Editor / LSP** | Tinymist LSP (`myriad-dreamin.tinymist`) | Preconfigured VS Code Dev Container & GitHub Codespaces template with `typstyle` format-on-save |
| **CI/CD Reproducibility** | `WORKDIR /workspace` + pinned version tags | Deterministic local and CI/CD PDF builds without host drift |
| **GHCR Image URI** | `ghcr.io/1solomonwakhungu/typst-dev-container/typst` | Public multi-arch OCI image on GitHub Container Registry |
| **OCI Dev Container Template** | `ghcr.io/1solomonwakhungu/typst-dev-container/templates/typst` | Template version `1.1.0` (`src/typst/devcontainer-template.json`) |

<!-- toolchain-versions:start -->
- **Typst**: 0.15.1 (`latest`, `slim`), 0.15.0, 0.14.2
- **Pandoc**: 3.14
- **Base images**: `debian:trixie-slim` (default / `:slim`) and `rust:1.100.0` (`:rust` variant, Debian 13 trixie)
<!-- toolchain-versions:end -->

Each Typst release is published as its own multi-arch (`linux/amd64`, `linux/arm64`) tag on GHCR in both slim Debian (default) and Rust variants:

```text
# Slim Debian default (~132–135 MB compressed)
ghcr.io/1solomonwakhungu/typst-dev-container/typst:latest
ghcr.io/1solomonwakhungu/typst-dev-container/typst:slim
ghcr.io/1solomonwakhungu/typst-dev-container/typst:<version>

# Rust toolchain variant (~624–667 MB compressed, adds rustc & cargo)
ghcr.io/1solomonwakhungu/typst-dev-container/typst:rust
ghcr.io/1solomonwakhungu/typst-dev-container/typst:<version>-rust
```

> The bullet block above is automatically updated by [`.github/scripts/update-toolchain.py`](./.github/scripts/update-toolchain.py) to stay in sync with [`images/typst/docker-bake.hcl`](./images/typst/docker-bake.hcl).

---

## Comparison vs. Alternatives

| Criteria | **Typst Dev Container** | TeX Live / LaTeX Docker | Overleaf | Local Homebrew / Cargo | Official `ghcr.io/typst/typst` |
|---|---|---|---|---|---|
| **Cost & License** | `$0` / Free / MIT | `$0` / Free / Open source | Freemium SaaS (paid tiers for extra collab & compile limits) | `$0` / Free / Open source | `$0` / Free / Apache-2.0 |
| **Footprint & Setup** | ~132–135 MB compressed (`debian:trixie-slim`); optional `:rust` (~624–667 MB) | Multi-GB full TeX Live images; slow CI pulls | No container pull; browser SaaS | Host installs per machine | Minimal binary-only Typst image |
| **Reproducible CI + Local** | 3 pinned Typst tags + pinned Pandoc (auto-updated) | Pinned yearly TeX Live snapshots | Tied to Overleaf-hosted TeX Live | Prone to host version drift | Pinned official Typst CLI tags |
| **Pandoc + Tinymist LSP** | Pinned Pandoc preinstalled + zero-config Tinymist LSP Dev Container template | Needs custom Dockerfile for Pandoc + LaTeX LSP | Built-in LaTeX web editor; no Typst/Pandoc CLI container | Manual install & setup on every host | Typst CLI only — no Pandoc, no git, no Dev Container template |
| **Offline / Local Privacy** | 100% local & offline with Docker; optional GitHub Codespaces | 100% local & offline with Docker | Cloud-hosted by default (Community Edition requires self-hosting) | 100% local & offline | 100% local & offline with Docker |
| **Apple Silicon (`arm64`)** | Native multi-arch `linux/amd64` + `linux/arm64` | Varies by image; some remain `amd64`-first | N/A (cloud servers) | Native host binaries | Multi-arch Linux builds |

### Honest Trade-Offs (When Another Option Is Better)

- **Choose Overleaf** when non-technical co-authors need real-time Google Docs–style browser co-editing and visual comment threads without Git or Docker.
- **Choose TeX Live / LaTeX Docker images** when a publisher, conference, or university strictly requires compiling legacy `.tex` files and custom `.cls`/`.sty` macros directly.
- **Choose official `ghcr.io/typst/typst`** when you only want the smallest possible Typst-only binary container in a CI step and do not need Pandoc, `git`, or a VS Code Dev Container.
- **Choose local Homebrew or Cargo installs** when you work solo on one machine, want zero Docker overhead, and do not need identical pinned environments across teammates or CI runners.

---

## Quick Start

Choose how you want to use it:

### 1. Add to an Existing Project (Recommended)

Apply the published [Dev Container Template](./src/typst/README.md) with the Dev Container CLI:

```bash
devcontainer templates apply \
  --template-id ghcr.io/1solomonwakhungu/typst-dev-container/templates/typst \
  --template-args '{"typstVersion": "latest"}'
```

Or in VS Code: run **Dev Containers: Add Dev Container Configuration Files...** → **Show All Definitions** → search `ghcr.io/1solomonwakhungu/typst-dev-container/templates/typst`.

Or drop this minimal `.devcontainer/devcontainer.json` into any repository (pin a specific release tag such as `:<version>` instead of `:latest` for reproducible builds):

```json
{
  "name": "Typst + Pandoc",
  "image": "ghcr.io/1solomonwakhungu/typst-dev-container/typst:latest",
  "customizations": {
    "vscode": {
      "extensions": ["myriad-dreamin.tinymist"],
      "settings": {
        "editor.formatOnSave": true,
        "tinymist.formatterMode": "typstyle"
      }
    }
  }
}
```

Then press <kbd>F1</kbd> → **Dev Containers: Reopen in Container**.

### 2. Try Instantly in GitHub Codespaces (No Local Docker)

Click the button below or run `gh codespace create --repo 1solomonwakhungu/typst-dev-container`:

[![Open in GitHub Codespaces](https://github.com/codespaces/badge.svg)](https://codespaces.new/1solomonwakhungu/typst-dev-container)

### 3. Run Directly with Docker / CI (No Editor Needed)

The image sets `WORKDIR /workspace`, so mount your document directory directly:

```bash
# Reproducible PDF build (pin a release tag from the list above instead of :latest in CI)
docker run --rm -v "$PWD":/workspace \
  ghcr.io/1solomonwakhungu/typst-dev-container/typst:latest \
  typst compile hello.typ

# Convert LaTeX or Markdown via Pandoc in the same container
docker run --rm -v "$PWD":/workspace \
  ghcr.io/1solomonwakhungu/typst-dev-container/typst:latest \
  pandoc article.tex -o article.typ
```

Swap `:latest` for any pinned release tag listed in the toolchain block above (or `:rust` / `:<version>-rust` for the Rust variant).

---

## Preconfigured VS Code Extensions (Template)

| Extension | Purpose |
|---|---|
| `myriad-dreamin.tinymist` | Typst language server, live preview, and `typstyle` format-on-save |
| `FreddyZhu.pandoc-assist` | Pandoc conversion helper inside VS Code |
| `stkb.rewrap` | Rewrap prose and comments |
| `shardulm94.trailing-spaces` | Highlight trailing whitespace |

The template also sets `files.eol` to `\n`, associates `*.typ` with `typst`, and enables `editor.formatOnSave` using `tinymist.formatterMode: "typstyle"`.

---

## Everyday Commands

### Typst → PDF

Create `hello.typ`:

```typst
#set text(size: 11pt)
#set page(
  paper: "us-letter",
  margin: (x: 1.5in, y: 1in),
)

= Hello, Typst!

Write modern markup and compile reproducible PDFs on any machine.
```

Compile once or watch for changes:

```bash
# One-time compile
typst compile hello.typ hello.pdf

# Watch and recompile on save
typst watch hello.typ hello.pdf
```

### Convert Existing Documents with Pandoc

```bash
# LaTeX to Typst
pandoc article.tex -o article.typ

# Markdown to editable Typst, then compile to PDF
pandoc input.md --to typst --output output.typ
typst compile output.typ

# Markdown directly to PDF via Typst
pandoc README.md -o README.pdf --pdf-engine=typst

# Word (.docx) to Markdown
pandoc document.docx -o document.md
```

> **Note:** Review converted `.typ` files after running Pandoc — complex LaTeX macros and custom layouts may need manual adjustments.

### Verify the Toolchain

```bash
typst --version
pandoc --version
git --version
# On :rust tags, also: rustc --version
```

---

## How Versions Stay Current

- **Weekly check:** Every Monday, [`.github/workflows/update-toolchain.yaml`](./.github/workflows/update-toolchain.yaml) checks the 3 newest stable Typst releases plus Rust and Pandoc, adopting a version only after upstream binaries and Docker base tags are published.
- **PR smoke tests:** [`.github/workflows/test-pr.yaml`](./.github/workflows/test-pr.yaml) builds the candidate image from the PR and verifies `typst` and `pandoc` inside the template before merge.
- **Automated publish:** Merges to `main` publish multi-arch images via [`containers.yaml`](./.github/workflows/containers.yaml) and the OCI template via [`release.yaml`](./.github/workflows/release.yaml).

---

## Prerequisites & Troubleshooting

**Prerequisites for local use:** VS Code (or compatible editor like VS Codium / Cursor), the [Dev Containers extension](https://marketplace.visualstudio.com/items?itemName=ms-vscode-remote.remote-containers), and Docker (Docker Desktop, WSL 2, or Docker Engine). No local setup is needed for GitHub Codespaces.

<details>
<summary><strong>First pull size &amp; disk space</strong></summary>

The default `debian:trixie-slim` image (`:latest`, `:slim`, `:<version>`) pulls ~132–135 MB compressed (~565–600 MB on disk depending on platform). The optional `:rust` variant (`:rust`, `:<version>-rust`) pulls ~624–667 MB compressed (~2.5–2.6 GB on disk). Subsequent starts reuse the local image cache.

</details>

<details>
<summary><strong><code>typst</code> or <code>pandoc</code> command not found</strong></summary>

Your terminal is likely running on the host rather than inside the container. Check that the bottom-left corner of VS Code shows **Dev Container**; if not, run **Dev Containers: Reopen in Container**.

</details>

<details>
<summary><strong>Container fails to start or pull</strong></summary>

Ensure Docker is running and test pulling the image directly:

```bash
docker pull ghcr.io/1solomonwakhungu/typst-dev-container/typst:latest
```

In VS Code, check the **Remote** output panel for detailed logs.

</details>

<details>
<summary><strong>Container user (<code>remoteUser</code>)</strong></summary>

The template runs as `root` by default. Remove the `"remoteUser": "root"` line from your generated `.devcontainer/devcontainer.json` if you prefer a non-root user.

</details>

---

## Agent Skills

This repository publishes two skills for coding agents via [skills.sh](https://skills.sh/1solomonwakhungu/typst-dev-container):

- [`typst-devcontainer-pandoc-setup`](./skills/typst-devcontainer-pandoc-setup/SKILL.md) — sets up and verifies containerized Typst + Pandoc workspaces, converts documents with Pandoc, and compiles Typst to PDF.
- [`typst-toolchain-version-updater`](./skills/typst-toolchain-version-updater/SKILL.md) — updates the buildable Typst, Rust, and Pandoc version matrix and publishing workflows in this repository.

```bash
npx skills add https://github.com/1solomonwakhungu/typst-dev-container --skill typst-devcontainer-pandoc-setup
npx skills add https://github.com/1solomonwakhungu/typst-dev-container --skill typst-toolchain-version-updater
```

---

## Contributing & License

Found a bug or want to suggest an improvement? [Open an issue](https://github.com/1solomonwakhungu/typst-dev-container/issues) or see [CONTRIBUTING.md](./CONTRIBUTING.md) for local build and smoke-test instructions.

Maintained by Solomon Wakhungu ([harlo.dev](https://harlo.dev) · [typst.harlo.dev](https://typst.harlo.dev)). Released under the [MIT License](./LICENSE).
