import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/mukta-malar/400.css'
import '@fontsource/mukta-malar/600.css'
import '@fontsource-variable/baloo-thambi-2'
import { App } from './App'
import './styles.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
