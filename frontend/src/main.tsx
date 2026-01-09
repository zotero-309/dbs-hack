import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import axios from 'axios'
import './App.css'
import App from './App.tsx'

// Configure global API client (axios)
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001'
axios.defaults.baseURL = API_BASE_URL
axios.defaults.headers.common['Content-Type'] = 'application/json'
axios.interceptors.request.use((config) => {
  const token = localStorage.getItem('auth_token')
  if (token) {
    config.headers = config.headers ?? {}
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Read theme cookie and apply to body before rendering
function getThemeFromCookie() {
  const name = 'active_theme='
  const decodedCookie = decodeURIComponent(document.cookie)
  const cookieArray = decodedCookie.split(';')
  
  for (let cookie of cookieArray) {
    cookie = cookie.trim()
    if (cookie.indexOf(name) === 0) {
      return cookie.substring(name.length, cookie.length)
    }
  }
  return null
}

// Apply theme class to body on page load
const savedTheme = getThemeFromCookie()
if (savedTheme) {
  document.body.classList.add(`theme-${savedTheme}`)
  if (savedTheme.endsWith('-scaled')) {
    document.body.classList.add('theme-scaled')
  }
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App initialTheme={savedTheme} />
  </StrictMode>,
)
