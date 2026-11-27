import { useEffect } from 'react'
import { modalCafe as m } from '../medidas.js'
import { useCierre } from './useCierre.js'
import './fotos.css' // el fondo oscuro es el mismo que el de las fotos
import './cafe.css'

// Pantalla del café ("El combustible"): el café grande y una nota al lado
export default function Cafe({ onCerrar }) {
  const { cerrando, cerrar } = useCierre(onCerrar)

  // Esc cierra
  useEffect(() => {
    const teclear = (e) => e.key === 'Escape' && cerrar()
    window.addEventListener('keydown', teclear)
    return () => window.removeEventListener('keydown', teclear)
  }, [cerrando])

  return (
    <div className={`fotos-fondo${cerrando ? ' cerrando' : ''}`} onClick={() => cerrar()}>
      <img
        className="cafe-grande"
        src="/objetos/cafe.png"
        alt="café frío con hielo"
        draggable="false"
        style={{ left: m.cafe.x, top: m.cafe.y, width: m.cafe.ancho, height: m.cafe.ancho }}
      />

      <div className="nota-cafe" style={{ left: m.nota.x, top: m.nota.y, width: m.nota.ancho }} onClick={(e) => e.stopPropagation()}>
        <p className="nota-etiqueta">El combustible</p>
        <p className="nota-texto">Funciono a café frío. Siempre hay uno en mi escritorio mientras diseño.</p>
      </div>
    </div>
  )
}
