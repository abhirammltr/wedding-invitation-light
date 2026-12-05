import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/index.css'
import App from './App.tsx'
import { DashboardRoute } from './pages/DashboardRoute.tsx'

const isDashboard = window.location.pathname.startsWith('/dashboard')

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {isDashboard ? <DashboardRoute /> : <App />}
  </StrictMode>,
)
