import { useEffect, useState } from 'react'
import { fotos } from '../fotos.js'
import { escenario, modalFotos as m } from '../medidas.js'
import './fotos.css'

// Giro y corrimiento de cada polaroid del montoncito (la 0 es la de arriba)
const POSES = [
  { giro: -0.8, x: 0, y: 0 },
  { giro: 3, x: 16, y: 6 },
  { giro: -3, x: -12, y: 12 },
  { giro: 5, x: 20, y: 18 },
]

// Pantalla de fotos: el escritorio se oscurece y aparece un montoncito de polaroids.
// "siguiente foto" manda la de arriba al fondo del montón.
export default function Fotos({ onCerrar }) {
  const [orden, setOrden] = useState(fotos.map((_, i) => i)) // orden[0] = la de arriba
  const [saliendo, setSaliendo] = useState(false)

  // Esc cierra
  useEffect(() => {
    const teclear = (e) => e.key === 'Escape' && onCerrar()
    window.addEventListener('keydown', teclear)
    return () => window.removeEventListener('keydown', teclear)
  }, [onCerrar])

  const siguiente = () => {
    if (saliendo) return
    setSaliendo(true) // la de arriba se desliza hacia afuera...
    setTimeout(() => {
      setOrden((o) => [...o.slice(1), o[0]]) // ...y se va al fondo
      setSaliendo(false)
    }, 260)
  }

  return (
    <div className="fotos-fondo" onClick={onCerrar}>
      {/* Se dibujan de atrás hacia adelante, así la de arriba queda encima */}
      {[...POSES.keys()].reverse().map((k) => {
        const foto = fotos[orden[k]]
        if (!foto) return null
        const pose = POSES[k]
        const sale = k === 0 && saliendo
        return (
          <div
            key={orden[k]}
            className="polaroid-grande"
            onClick={(e) => e.stopPropagation()}
            style={{
              left: (escenario.ancho - m.polaroid.ancho) / 2, top: m.polaroid.y, width: m.polaroid.ancho, height: m.polaroid.alto,
              transform: sale ? 'translate(340px, -30px) rotate(14deg)' : `translate(${pose.x}px, ${pose.y}px) rotate(${pose.giro}deg)`,
              opacity: sale ? 0 : 1,
            }}
          >
            <div className="polaroid-marco" style={{ left: m.marco.izquierda, right: m.marco.izquierda, top: m.marco.arriba, bottom: m.marco.abajo }}>
              <div className="polaroid-foto">
                {foto.imagen ? <img src={foto.imagen} alt={foto.epigrafe} /> : <span>{foto.texto}</span>}
              </div>
            </div>
            <p className="polaroid-epigrafe">{foto.epigrafe}</p>
          </div>
        )
      })}

      <button type="button" className="fotos-siguiente" style={{ top: m.boton.y }} onClick={(e) => { e.stopPropagation(); siguiente() }}>
        siguiente foto →
      </button>
    </div>
  )
}
