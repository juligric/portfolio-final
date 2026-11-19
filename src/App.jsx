import { useState } from 'react'
import Loading from './components/Loading.jsx'
import Home from './components/Home.jsx'

// REFERENCIA: imagen del diseño encima con poca opacidad. Para sacarla,
// borrá el <img> de abajo (y public/referencia.png cuando ya no la uses).
// Agregando ?ref=0 a la URL se oculta. Con ?pantalla=2 se salta la carga.
export default function App() {
  const mostrarRef = !window.location.search.includes('ref=0')
  const mostrarFooterRef = !window.location.search.includes('footer-ref=0')
  const saltar = window.location.search.includes('pantalla=2')
  const [cargando, setCargando] = useState(!saltar)

  return (
    <>
      {cargando ? <Loading onDone={() => setCargando(false)} /> : <Home />}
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
      {!cargando && mostrarFooterRef && (
        <img className="footer-reference" src="/footer-referencia.png" alt="" />
      )}
    </>
  )
}
