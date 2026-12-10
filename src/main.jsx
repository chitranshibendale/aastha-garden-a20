import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import './styles.css'

const base = import.meta.env.BASE_URL.replace(/\/$/, '')

// Old links used #/page (e.g. …/#/floor-plans). Turn them into the clean URL.
if (window.location.hash.startsWith('#/')) {
  window.history.replaceState(null, '', base + window.location.hash.slice(1))
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter basename={base}>
      <App />
    </BrowserRouter>
  </React.StrictMode>
)
