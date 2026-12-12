import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const distDir = path.join(rootDir, 'dist')
const ssrDir = path.join(rootDir, 'dist-ssr')
const htmlPath = path.join(distDir, 'index.html')

const entryPath = path.join(ssrDir, 'entry-server.js')
const { render } = await import(pathToFileURL(entryPath).href)
const { html, structuredData } = render()

const jsonLd = JSON.stringify(structuredData).replace(/</g, '\\u003c')
const headInjection = `<script type="application/ld+json">${jsonLd}</script>`

const template = fs.readFileSync(htmlPath, 'utf8')
if (!template.includes('<!--ssr-head-->') || !template.includes('<!--ssr-outlet-->')) {
  throw new Error('Missing <!--ssr-head--> or <!--ssr-outlet--> markers in dist/index.html')
}

const rendered = template
  .replace('<!--ssr-head-->', headInjection)
  .replace('<!--ssr-outlet-->', html)

if (!rendered.includes('<table') || !rendered.includes('application/ld+json')) {
  throw new Error('Prerendered HTML verification failed: missing <table> or JSON-LD script')
}

fs.writeFileSync(htmlPath, rendered, 'utf8')
fs.rmSync(ssrDir, { recursive: true, force: true })

console.log(`Prerendered ${htmlPath} (${rendered.length} bytes, SSR tables + JSON-LD verified)`)
