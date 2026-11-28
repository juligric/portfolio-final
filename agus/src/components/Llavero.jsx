import { useEffect } from 'react'
import { modalLlavero as m } from '../medidas.js'
import { useCierre } from './useCierre.js'
import './fotos.css' // el fondo oscuro es el mismo que el de las fotos
import './llavero.css'

// Las dos notas: la del llavero (LAIKA) y la de la pelota (Virtual Tenis)
const NOTAS = {
  laika: {
    clase: 'nota-laika',
    etiqueta: 'LAIKA',
    textos: [
      'Desde marzo estoy con mi equipo armando LAIKA, un perro robot que entra primero a un rescate para que nadie tenga que entrar a ciegas.',
      'A mí me tocó la marca, la app, la caja en 3D y contarlo en redes. Este llavero lo modelamos en 3D.',
      'Con LAIKA aprendí a trabajar en equipo y a resolver problemas sobre la marcha.',
    ],
  },
  tenis: {
    clase: 'nota-tenis',
    etiqueta: 'Virtual Tenis',
    textos: [
      'En 4to año me metí en Blender para hacer el mundo de un juego de realidad virtual para entrenar tenis, y le diseñé el logo. Construir un lugar donde alguien se pone unos lentes y entra me voló la cabeza.',
    ],
  },
}

// Pantalla del llavero: el llavero grande con la pelota de tenis y una nota.
// tema = 'laika' (se abre desde el llavero) o 'tenis' (se abre desde la pelota)
export default function Llavero({ onCerrar, tema = 'laika' }) {
  const nota = NOTAS[tema]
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
        className="llavero-grande"
        src="/objetos/llavero.png"
        alt="llavero de LAIKA"
        draggable="false"
        style={{ left: m.llavero.x, top: m.llavero.y, width: m.llavero.ancho, rotate: `${m.llavero.giro}deg` }}
      />
      <img
        className="llavero-grande"
        src="/objetos/pelota.png"
        alt="pelota de tenis"
        draggable="false"
        style={{ left: m.pelota.x, top: m.pelota.y, width: m.pelota.ancho }}
      />

      <div className={`nota-llavero ${nota.clase}`} style={{ left: m.nota.x, top: m.nota.y, width: m.nota.ancho }} onClick={(e) => e.stopPropagation()}>
        <p className="nota-etiqueta">{nota.etiqueta}</p>
        {nota.textos.map((t) => <p key={t} className="nota-texto">{t}</p>)}
      </div>
    </div>
  )
}
