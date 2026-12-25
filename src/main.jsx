import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

// Fontes hospedadas junto com o site (sem depender do Google Fonts).
import '@fontsource-variable/playfair-display/wght.css'
import '@fontsource-variable/playfair-display/wght-italic.css'
import '@fontsource-variable/jost/index.css'

import './styles/base.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
