import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/jua'
import '@fontsource/gowun-dodum'
import './styles.css'
import App from './App.tsx'
import { setupDevice } from './lib/device.ts'

setupDevice()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
