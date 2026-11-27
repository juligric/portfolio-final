import { useEffect, useState } from 'react'
import { modalCookie as m } from '../medidas.js'
import { useCierre } from './useCierre.js'
import './fotos.css' // el fondo oscuro es el mismo que el de las fotos
import './cookie.css'

const MAX_MORDISCOS = 8 // después de esto, el próximo toque trae una cookie nueva

// Pantalla de la cookie (Cuquis): la cookie grande. Cada toque le da un mordisco donde tocaste.
export default function Cookie({ onCerrar }) {
  const { cerrando, cerrar } = useCierre(onCerrar)
  const [mordiscos, setMordiscos] = useState([]) // posiciones { x, y } dentro de la cookie

  // Esc cierra
  useEffect(() => {
    const teclear = (e) => e.key === 'Escape' && cerrar()
    window.addEventListener('keydown', teclear)
    return () => window.removeEventListener('keydown', teclear)
  }, [cerrando])

  const morder = (e) => {
    e.stopPropagation()
    if (mordiscos.length >= MAX_MORDISCOS) return setMordiscos([])
    // El escenario está escalado: se pasa del tamaño en pantalla al tamaño del diseño
    const caja = e.currentTarget.getBoundingClientRect()
    const escala = caja.width / m.cookie.ancho
    setMordiscos([...mordiscos, { x: (e.clientX - caja.left) / escala, y: (e.clientY - caja.top) / escala }])
  }

  // Cada mordisco es un círculo transparente en la máscara de la imagen
  const mascara = mordiscos.map((b) => `radial-gradient(circle at ${b.x}px ${b.y}px, transparent ${m.mordisco}px, #000 ${m.mordisco + 1}px)`).join(', ')

  return (
    <div className={`fotos-fondo${cerrando ? ' cerrando' : ''}`} onClick={() => cerrar()}>
      <button
        type="button"
        className="cookie-grande"
        aria-label="dale un mordisco a la cookie"
        style={{ left: m.cookie.x, top: m.cookie.y, width: m.cookie.ancho, height: m.cookie.ancho }}
        onClick={morder}
      >
        <img
          src="/objetos/cookie.png"
          alt=""
          draggable="false"
          style={mascara ? { maskImage: mascara, WebkitMaskImage: mascara } : undefined}
        />
      </button>

      <div className="nota-cuquis" style={{ left: m.nota.x, top: m.nota.y, width: m.nota.ancho }} onClick={(e) => e.stopPropagation()}>
        <p className="nota-etiqueta">Cuquis</p>
        <p className="nota-cuquis-texto">Me propuse crear una marca de cookies desde cero, sin nada, ni siquiera un nombre. Le inventé el nombre, la personalidad, el packaging y el manual de marca.</p>
      </div>

      <p className="cookie-pista" style={{ left: m.pista.x, top: m.pista.y }}>
        {mordiscos.length === 0 ? 'dale un mordisco (tocala)' : '¡otra!'}
      </p>
    </div>
  )
}
