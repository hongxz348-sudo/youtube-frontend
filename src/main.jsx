import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { AuthProvider } from './contexts/AuthContext'
import { BrowserRouter } from 'react-router-dom'
import { PersistentPlayerProvider } from './contexts/PersistentPlayerContext'

const savedTheme = localStorage.getItem("streamHub_theme")
if (savedTheme === "dark") {
  document.documentElement.classList.add("dark")
}

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <PersistentPlayerProvider>
      <AuthProvider>
        <StrictMode>
          <App />
        </StrictMode>
      </AuthProvider>
    </PersistentPlayerProvider>
  </BrowserRouter>
)
