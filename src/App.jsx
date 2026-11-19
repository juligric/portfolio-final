import { useState } from 'react'
import Loading from './components/Loading.jsx'
import Home from './components/Home.jsx'

// Con ?pantalla=2 se salta la carga.
export default function App() {
  const saltar = window.location.search.includes('pantalla=2')
  const [cargando, setCargando] = useState(!saltar)

  return (
    <>
      {cargando ? <Loading onDone={() => setCargando(false)} /> : <Home />}
    </>
  )
}
