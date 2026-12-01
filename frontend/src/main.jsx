import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import './index.css'
import App from './App.jsx'
import CatalogGate from './components/CatalogGate.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <CatalogGate>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </CatalogGate>
  </StrictMode>,
)
