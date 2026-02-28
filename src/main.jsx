import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './index.css' // <--- এই লাইনটি অবশ্যই থাকতে হবে

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)