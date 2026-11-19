import { useState } from 'react'
import './ventana.css'
import { useMedidas, avisarCambio } from '../useMedidas.js'
import { useSalida } from './useSalida.js'

// Marco de ventana: barra de título, menú, botones y arrastrar.
// medidas = { x, y, ancho, alto } (viene de medidas.js)
export default function Ventana({ nombre, titulo, icono, menu = [], colores, medidas, onClose, onMinimize, z, onEnfocar, maximizada: abrirMaximizada = false, sinMaximizar = false, children }) {
  useMedidas() // se redibuja cuando cambian las medidas
  const salida = useSalida(onClose, onMinimize)
  const [maximizada, setMaximizada] = useState(abrirMaximizada) // abrirMaximizada: se abre ya maximizada

  // Arrastrar la ventana agarrándola de la barra de título
  const arrastrar = (e) => {
    if (e.button !== 0) return
    e.preventDefault()
    const escala = e.currentTarget.closest('.stage').getBoundingClientRect().width / 1440
    const inicio = { mouseX: e.clientX, mouseY: e.clientY, x: medidas.x, y: medidas.y }
    const mover = (m) => {
      medidas.x = Math.round(inicio.x + (m.clientX - inicio.mouseX) / escala)
      medidas.y = Math.round(inicio.y + (m.clientY - inicio.mouseY) / escala)
      avisarCambio()
    }
    const soltar = () => {
      window.removeEventListener('pointermove', mover)
      window.removeEventListener('pointerup', soltar)
    }
    window.addEventListener('pointermove', mover)
    window.addEventListener('pointerup', soltar)
  }

  const noArrastrar = (e) => e.stopPropagation()

  return (
    <section
      data-nombre={nombre}
      className={`ventana${maximizada ? ' es-maximizada' : ''}${salida.saliendo ? ' saliendo' : ''}`}
      onAnimationEnd={salida.alTerminar}
      onPointerDown={onEnfocar}
      style={{
        zIndex: z,
        '--zoom': maximizada ? 1.8 : 1, // las ventanas pueden usarlo para agrandar su contenido al maximizar
        left: medidas.x, top: medidas.y, width: medidas.ancho, height: medidas.alto,
        boxShadow: `8px 8px 0 ${colores.sombra}`,
      }}
    >
      <header
        className="ventana-barra"
        style={{ background: `linear-gradient(90deg, ${colores.barraA}, ${colores.barraB})` }}
        onPointerDown={arrastrar}
      >
        {icono && <img src={icono} alt="" draggable="false" />}
        <span>{titulo}</span>
        <div className="ventana-botones">
          <button type="button" aria-label="Minimizar" onPointerDown={noArrastrar} onClick={salida.minimizar}>-</button>
          <button type="button" aria-label="Maximizar" disabled={sinMaximizar} onPointerDown={noArrastrar} onClick={() => setMaximizada(!maximizada)}>□</button>
          <button type="button" aria-label="Cerrar" onPointerDown={noArrastrar} onClick={salida.cerrar}>×</button>
        </div>
      </header>
      {menu.length > 0 && (
        <div className="ventana-menu">
          {menu.map((item) => <span key={item}>{item}</span>)}
        </div>
      )}
      <div className="ventana-cuerpo">{children}</div>
    </section>
  )
}
