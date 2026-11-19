import { useState } from 'react'
import './ventana.css'

// Marco de ventana: barra de título, menú, botones y arrastrar.
// medidas = { x, y, ancho, alto } (viene de medidas.js)
export default function Ventana({ titulo, icono, menu = [], colores, medidas, onClose, onMinimize, children }) {
  const [pos, setPos] = useState({ x: medidas.x, y: medidas.y })
  const [maximizada, setMaximizada] = useState(false)

  // Arrastrar la ventana agarrándola de la barra de título
  const arrastrar = (e) => {
    if (e.button !== 0) return
    e.preventDefault()
    const escala = e.currentTarget.closest('.stage').getBoundingClientRect().width / 1440
    const inicio = { mouseX: e.clientX, mouseY: e.clientY, x: pos.x, y: pos.y }
    const mover = (m) => setPos({
      x: inicio.x + (m.clientX - inicio.mouseX) / escala,
      y: inicio.y + (m.clientY - inicio.mouseY) / escala,
    })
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
      className={`ventana${maximizada ? ' es-maximizada' : ''}`}
      style={{
        left: pos.x, top: pos.y, width: medidas.ancho, height: medidas.alto,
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
          <button type="button" aria-label="Minimizar" onPointerDown={noArrastrar} onClick={onMinimize}>-</button>
          <button type="button" aria-label="Maximizar" onPointerDown={noArrastrar} onClick={() => setMaximizada(!maximizada)}>□</button>
          <button type="button" aria-label="Cerrar" onPointerDown={noArrastrar} onClick={onClose}>×</button>
        </div>
      </header>
      <div className="ventana-menu">
        {menu.map((item) => <span key={item}>{item}</span>)}
      </div>
      <div className="ventana-cuerpo">{children}</div>
    </section>
  )
}
