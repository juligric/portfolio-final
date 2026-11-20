import { useEffect, useState } from 'react'
import { modalPulsera as m } from '../medidas.js'
import { useCierre } from './useCierre.js'
import './fotos.css' // el fondo oscuro es el mismo que el de las fotos
import './pulsera.css'

const INTRO = 'Tocá los pasos de abajo.' // lo que dice antes de elegir un paso

// Los 3 pasos: cada botón cambia el texto de la nota amarilla
const PASOS = [
  { boton: 'invento un mundo', texto: 'Primero invento un mundo: una historia, un personaje, un disfraz. Los chicos no entran a una clase, entran a una aventura.' },
  { boton: 'invito a jugar', texto: 'Después, juegos que dan ganas de participar, pensados para la edad del grupo.' },
  { boton: 'charlamos', texto: 'Y cuando ya están adentro, charlamos: cada uno dice lo que piensa y aprendemos de las diferencias.' },
]

// Pantalla de la pulsera ("Mis sábados"): la pulsera grande, una nota amarilla y 3 pasos
export default function Pulsera({ onCerrar }) {
  const { cerrando, cerrar } = useCierre(onCerrar)
  const [paso, setPaso] = useState(null) // null = el texto de arriba de todo

  // Esc cierra
  useEffect(() => {
    const teclear = (e) => e.key === 'Escape' && cerrar()
    window.addEventListener('keydown', teclear)
    return () => window.removeEventListener('keydown', teclear)
  }, [cerrando])

  return (
    <div className={`fotos-fondo${cerrando ? ' cerrando' : ''}`} onClick={() => cerrar()}>
      <img
        className="pulsera-grande"
        src="/objetos/pulsera-grande.png"
        alt="pulsera roja"
        draggable="false"
        style={{ left: m.pulsera.x, top: m.pulsera.y, width: m.pulsera.ancho }}
      />

      <div className="nota-sabados" style={{ left: m.nota.x, top: m.nota.y, width: m.nota.ancho }} onClick={(e) => e.stopPropagation()}>
        <p className="nota-etiqueta">Mis sábados</p>
        <p className="nota-texto">Tengo el título de educadora no formal y los sábados doy actividades para chicos.</p>
        <p className="nota-texto">{paso === null ? INTRO : PASOS[paso].texto}</p>
        <p className="nota-texto">[CONTÁ ACÁ: una actividad que te salió increíble]</p>
      </div>

      <div className="pasos" style={{ left: m.nota.x, top: m.botones.y }} onClick={(e) => e.stopPropagation()}>
        {PASOS.map((p, i) => (
          <button key={p.boton} type="button" className={paso === i ? 'activo' : ''} onClick={() => setPaso(paso === i ? null : i)}>
            {p.boton}
          </button>
        ))}
      </div>

    </div>
  )
}
