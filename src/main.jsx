import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import WebLayout from './layouts/WebLayout.jsx'

createRoot(document.getElementById('root')).render(
  
    <BrowserRouter>
      
      <WebLayout>
        <App />
      </WebLayout>
    
    </BrowserRouter>
  
)
