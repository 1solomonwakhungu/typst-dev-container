import '@primer/react-brand/fonts/fonts.css'
import '@primer/react-brand/lib/css/main.css'
import './global.css'

import { ThemeProvider } from '@primer/react-brand'
import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'

import App from './App.tsx'

const container = document.getElementById('root')!
const app = (
  <StrictMode>
    <ThemeProvider colorMode="dark">
      <App />
    </ThemeProvider>
  </StrictMode>
)

if (container.hasChildNodes() && container.firstChild?.nodeType !== Node.COMMENT_NODE) {
  hydrateRoot(container, app)
} else {
  createRoot(container).render(app)
}
