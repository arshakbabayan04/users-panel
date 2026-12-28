import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import 'bootstrap/dist/css/bootstrap.min.css'
import RoutesList from './routes/RoutesList'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RoutesList></RoutesList>
  </StrictMode>,
)
