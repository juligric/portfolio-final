import { useEffect, useState } from 'react'
import { modalBillete as m } from '../medidas.js'
import { useCierre } from './useCierre.js'
import './fotos.css' // el fondo oscuro es el mismo que el de las fotos
import './billete.css'

// Pantalla del billete: el billete grande. Un clic lo da vuelta.
export default function Billete({ onCerrar }) {
  const { cerrando, cerrar } = useCierre(onCerrar)
  const [vuelta, setVuelta] = useState(false) // false = se ve el reverso

  // Esc cierra
  useEffect(() => {
    const teclear = (e) => e.key === 'Escape' && cerrar()
    window.addEventListener('keydown', teclear)
    return () => window.removeEventListener('keydown', teclear)
  }, [cerrando])

  return (
    <div className={`fotos-fondo${cerrando ? ' cerrando' : ''}`} onClick={() => cerrar()}>
      <button
        type="button"
        className="billete-grande"
        style={{ left: m.billete.x, top: m.billete.y, width: m.billete.ancho, height: m.billete.alto }}
        aria-label="Dar vuelta el billete"
        onClick={(e) => { e.stopPropagation(); setVuelta(!vuelta) }}
      >
        <span className="billete-giro" style={{ transform: `rotateY(${vuelta ? 180 : 0}deg)` }}>
          <img className="billete-cara" src="/objetos/billete-reverso.jpg" alt="" draggable="false" />
          <img className="billete-cara billete-atras" src="/objetos/billete-frente.jpg" alt="" draggable="false" />
        </span>
      </button>

      <p className="billete-nota" style={{ left: m.nota.x, top: m.nota.y, width: m.nota.ancho, height: m.nota.alto }} onClick={(e) => e.stopPropagation()}>
        Soy de Argentina. Tocá el billete para darlo vuelta.
      </p>

    </div>
  )
}
