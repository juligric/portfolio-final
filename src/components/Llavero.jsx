import { useEffect } from 'react'
import { modalLlavero as m } from '../medidas.js'
import { useCierre } from './useCierre.js'
import './fotos.css' // el fondo oscuro es el mismo que el de las fotos
import './llavero.css'

// Pantalla del llavero (LAIKA): el llavero grande con la pelota de tenis y una nota gris
export default function Llavero({ onCerrar }) {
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

      <div className="nota-laika" style={{ left: m.nota.x, top: m.nota.y, width: m.nota.ancho }} onClick={(e) => e.stopPropagation()}>
        <p className="nota-etiqueta">LAIKA</p>
        <p className="nota-texto">Desde marzo estoy con mi equipo armando LAIKA, un perro robot que entra primero a un rescate para que nadie tenga que entrar a ciegas.</p>
        <p className="nota-texto">A mí me tocó la marca, la app, la caja en 3D y contarlo en redes. Este llavero lo modelamos en 3D.</p>
        <p className="nota-texto">Con LAIKA aprendí a trabajar en equipo y a resolver problemas sobre la marcha.</p>
      </div>
    </div>
  )
}
