import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { App } from './App'
import { ParejaScreen } from './screens/Pareja'
import { PrivacidadScreen } from './screens/Privacidad'
import { TraspasoScreen } from './screens/Traspaso'
import './styles/global.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        {/* The partner page needs no account, so it sits outside the signed-in app. */}
        <Route path="/pareja/:token" element={<ParejaScreen />} />
        <Route path="/entorno/:token" element={<ParejaScreen audience="entorno" />} />
        <Route path="/privacidad" element={<PrivacidadScreen />} />
        <Route path="/instalar/:token" element={<TraspasoScreen />} />
        <Route path="*" element={<App />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
