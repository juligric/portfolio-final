import { useEffect, useRef, useState } from 'react'
import { modalNaranja as m } from '../medidas.js'
import { useCierre } from './useCierre.js'
import './fotos.css' // el fondo oscuro es el mismo que el de las fotos
import './naranja.css'

// Stickers pegados en la naranja. lat / lon = dónde están (en grados, 0 y 0 = justo al frente),
// ancho / alto = tamaño real en el escenario.
const STICKERS = [
  { img: '/objetos/naranja-agus.png', lat: 5, lon: -33, ancho: 131, alto: 198 },
  { img: '/objetos/naranja-agustina.png', lat: 20, lon: 23, ancho: 118, alto: 164 },
  { img: '/objetos/naranja-tira.png', lat: 2, lon: -58, ancho: 45, alto: 154 },
]

const PERSPECTIVA = 3000
const radio = m.esfera.diametro / 2

// Pantalla de la naranja: se arrastra para girarla y ver sus stickers
export default function Naranja({ onCerrar }) {
  const { cerrando, cerrar } = useCierre(onCerrar)
  const [giro, setGiro] = useState({ yaw: 0, pitch: 0 })
  const arrastre = useRef(null)

  // Esc cierra
  useEffect(() => {
    const teclear = (e) => e.key === 'Escape' && cerrar()
    window.addEventListener('keydown', teclear)
    return () => window.removeEventListener('keydown', teclear)
  }, [cerrando])

  const empezar = (e) => {
    e.currentTarget.setPointerCapture(e.pointerId)
    arrastre.current = { x: e.clientX, y: e.clientY }
  }
  const mover = (e) => {
    if (!arrastre.current) return
    const dx = e.clientX - arrastre.current.x
    const dy = e.clientY - arrastre.current.y
    arrastre.current = { x: e.clientX, y: e.clientY }
    setGiro((g) => ({ yaw: g.yaw + dx * 0.4, pitch: Math.max(-80, Math.min(80, g.pitch - dy * 0.4)) }))
  }
  const soltar = () => { arrastre.current = null }

  return (
    <div className={`fotos-fondo${cerrando ? ' cerrando' : ''}`} onClick={() => cerrar()}>
      {/* La naranja: un círculo con luz, y los stickers girando en 3D por encima */}
      <div
        className="naranja-esfera"
        style={{ left: m.esfera.x, top: m.esfera.y, width: m.esfera.diametro, height: m.esfera.diametro, perspective: PERSPECTIVA }}
        onClick={(e) => e.stopPropagation()}
        onPointerDown={empezar}
        onPointerMove={mover}
        onPointerUp={soltar}
        onPointerCancel={soltar}
      >
        <div
          className="naranja-giro"
          style={{ transform: `scale(${(PERSPECTIVA - radio) / PERSPECTIVA}) rotateX(${giro.pitch}deg) rotateY(${giro.yaw}deg)` }}
        >
          {STICKERS.map((s) => (
            <img
              key={s.img}
              className="naranja-sticker"
              src={s.img}
              alt=""
              draggable="false"
              style={{
                left: -s.ancho / 2, top: -s.alto / 2, width: s.ancho, height: s.alto,
                transform: `rotateY(${s.lon}deg) rotateX(${s.lat}deg) translateZ(${radio - 4}px)`,
              }}
            />
          ))}
        </div>
      </div>

      <div className="nota-curiosa" style={{ left: m.nota.x, top: m.nota.y, width: m.nota.ancho }} onClick={(e) => e.stopPropagation()}>
        <p className="nota-etiqueta">Dato curioso</p>
        <p className="nota-curiosa-texto">
          Colecciono las etiquetas que vienen pegadas en la fruta. Junté tantas que les hice un librito para guardarlas, y hoy se vende. Después empecé a diseñar mis propios stickers: los de esta naranja son míos.
        </p>
      </div>

      <p className="naranja-pista" style={{ left: m.pista.x, top: m.pista.y, width: m.pista.ancho }}>mantené presionado y arrastrá para girarla</p>

    </div>
  )
}
