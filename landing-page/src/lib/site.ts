export const REPO = '1solomonwakhungu/typst-dev-container'
export const REPO_URL = `https://github.com/${REPO}`
export const CLONE_URL = `${REPO_URL}.git`
export const CODESPACES_URL = `https://codespaces.new/${REPO}`
export const IMAGE = 'ghcr.io/1solomonwakhungu/typst-dev-container/typst'
export const TEMPLATE_ID = 'ghcr.io/1solomonwakhungu/typst-dev-container/templates/typst'
export const GHCR_PACKAGE_URL = `${REPO_URL}/pkgs/container/typst-dev-container%2Ftypst`
export const SITE_URL = 'https://typst.harlo.dev'
export const HARLO_URL = 'https://harlo.dev'
export const AUTHOR_URL = 'https://github.com/1solomonwakhungu'
export const UPDATED_YEAR = '2026'
export const UPDATED_DATE = '2026-12-12'

export const toolchain = __TOOLCHAIN__
export const latestRow = toolchain.rows.find((row) => row.typst === toolchain.latest)!
