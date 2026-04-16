import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import { syncFromServer } from './data/store'
import { LanguageProvider } from './context/LanguageContext'

// Pull latest data from Vercel KV on every page load.
// This ensures data survives deploys, server restarts and cross-browser sessions.
syncFromServer()

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <LanguageProvider>
      <App />
    </LanguageProvider>
  </BrowserRouter>,
)
