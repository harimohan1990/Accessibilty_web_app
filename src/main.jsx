import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import { ensureVoicesLoaded } from './utils/speech'
import './index.css'

ensureVoicesLoaded()

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
