import { ThemeProvider } from '@primer/react-brand'
import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'

import App from './App.tsx'
import { buildStructuredData } from './lib/structuredData.ts'

export function render() {
  const html = renderToString(
    <StrictMode>
      <ThemeProvider colorMode="dark">
        <App />
      </ThemeProvider>
    </StrictMode>,
  )

  return {
    html,
    structuredData: buildStructuredData(),
  }
}
