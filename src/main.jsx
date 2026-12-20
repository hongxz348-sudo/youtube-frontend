import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { AuthProvider } from './contexts/AuthContext'

const savedTheme = localStorage.getItem("streamHub_theme")
if (savedTheme === "dark") {
  document.documentElement.classList.add("dark")
}

createRoot(document.getElementById('root')).render(
 <AuthProvider>
    <StrictMode>
      <App />
    </StrictMode>
 </AuthProvider>
)
