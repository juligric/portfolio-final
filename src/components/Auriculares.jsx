import { useEffect, useState } from 'react'
import { modalAuriculares as m } from '../medidas.js'
import { MUSICA, BUSQUEDA, aEmbed } from '../musica.js'
import { useCierre } from './useCierre.js'
import ReferenciaAuriculares from '../dev/ReferenciaAuriculares.jsx' // DEV: borrar antes del merge
import './fotos.css' // el fondo oscuro es el mismo que el de las fotos
import './auriculares.css'

// Pantalla de los auriculares: los AirPods grandes, una nota lila y el botón "dale play"
export default function Auriculares({ onCerrar }) {
  const { cerrando, cerrar } = useCierre(onCerrar)
  const [sonando, setSonando] = useState(false)
  const embed = aEmbed(MUSICA)

  // Esc cierra
  useEffect(() => {
    const teclear = (e) => e.key === 'Escape' && cerrar()
    window.addEventListener('keydown', teclear)
    return () => window.removeEventListener('keydown', teclear)
  }, [cerrando])

  const darPlay = () => {
    if (embed) setSonando(!sonando) // con link: aparece (o se va) el reproductor
    else window.open(BUSQUEDA, '_blank', 'noopener') // sin link: busca la banda en Spotify
  }

  return (
    <div className={`fotos-fondo${cerrando ? ' cerrando' : ''}`} onClick={() => cerrar()}>
      <img
        className="auriculares-grande"
        src="/objetos/airpods-grande.png"
        alt="auriculares"
        draggable="false"
        style={{ left: m.imagen.x, top: m.imagen.y, width: m.imagen.ancho }}
      />

      <div className="nota-lila" style={{ left: m.nota.x, top: m.nota.y, width: m.nota.ancho }} onClick={(e) => e.stopPropagation()}>
        <p className="nota-etiqueta">Mis auriculares</p>
        <p className="nota-titulo">No diseño sin música. Dale play.</p>
        <p className="nota-detalle">Lo que más escucho: Silvestre y la Naranja</p>
      </div>

      <button type="button" className="boton-play" style={{ left: m.nota.x, top: m.boton.y }} onClick={(e) => { e.stopPropagation(); darPlay() }}>
        <span aria-hidden="true">{sonando ? '■' : '▶'}</span> {sonando ? 'pausar' : 'dale play'}
      </button>

      {/* El reproductor (solo aparece cuando hay link en musica.js y se toca "dale play") */}
      {embed && sonando && (
        <iframe
          className="reproductor"
          style={{ left: m.nota.x, top: m.reproductor.y }}
          src={embed}
          title="Música"
          allow="autoplay; encrypted-media"
          onClick={(e) => e.stopPropagation()}
        />
      )}

      {import.meta.env.DEV && <ReferenciaAuriculares />}
    </div>
  )
}
