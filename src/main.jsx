import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import QrLinksPage from './pages/QrLinksPage.jsx'

function RootRouter() {
  const path = window.location.pathname.replace(/\/+$/, '').toLowerCase()
  if (path === '/qr' || path === '/links' || path === '/conecta') {
    return <QrLinksPage />
  }
  return <App />
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RootRouter />
  </StrictMode>,
)
