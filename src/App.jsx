import { useState } from 'react'
import Loading from './components/Loading.jsx'
import Home from './components/Home.jsx'
import Elegir from './components/Elegir.jsx'

// REFERENCIA: imagen del diseño encima con poca opacidad. Para sacarla,
// borrá el <img> de abajo (y public/referencia.png cuando ya no la uses).
// Agregando ?ref=0 a la URL se oculta. Con ?pantalla=2 se salta la carga.
export default function App() {
  const mostrarRef = !window.location.search.includes('ref=0')
  const saltar = window.location.search.includes('pantalla=2')
  const [cargando, setCargando] = useState(!saltar)
  const [eligio, setEligio] = useState(saltar) // primero se elige portfolio (el de Agus está en /agus/)

  return (
    <>
      {!eligio ? <Elegir onJuli={() => setEligio(true)} /> : cargando ? <Loading onDone={() => setCargando(false)} /> : <Home />}
      {mostrarRef && (
        <img
          src="/referencia.png"
          alt=""
          style={{
            position: 'fixed',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'fill',
            opacity: 0,
            pointerEvents: 'none',
            zIndex: 999,
          }}
        />
      )}
    </>
  )
}
