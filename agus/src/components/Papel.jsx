import { useEffect } from 'react'
import { modalPapel as m } from '../medidas.js'
import { useCierre } from './useCierre.js'
import './fotos.css' // el fondo oscuro es el mismo que el de las fotos
import './papel.css'

// Pantalla del papel ("Idea descartada"): la hoja arrugada abierta con una frase
export default function Papel({ onCerrar }) {
  const { cerrando, cerrar } = useCierre(onCerrar)

  // Esc cierra
  useEffect(() => {
    const teclear = (e) => e.key === 'Escape' && cerrar()
    window.addEventListener('keydown', teclear)
    return () => window.removeEventListener('keydown', teclear)
  }, [cerrando])

  return (
    <div className={`fotos-fondo${cerrando ? ' cerrando' : ''}`} onClick={() => cerrar()}>
      <div className="papel-hoja" style={{ left: m.x, top: m.y, width: m.ancho, height: m.alto }} onClick={(e) => e.stopPropagation()}>
        <p className="papel-etiqueta">Idea descartada nº 47</p>
        <p className="papel-titulo">¿Cuándo termina un diseño?</p>
        <p className="papel-texto">Nunca. Siempre falta "un cambio más".</p>
      </div>
    </div>
  )
}
