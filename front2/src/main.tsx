import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Toaster } from 'sonner'
import './main.css'
import Rotas from './Routes/Routes.tsx'


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Rotas />
    <Toaster position="top-right" richColors />
  </StrictMode>,
)
