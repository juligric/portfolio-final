import { useEffect, useState } from 'react'
import { modalStickers as m } from '../medidas.js'
import { useCierre } from './useCierre.js'
import './fotos.css' // el fondo oscuro es el mismo que el de las fotos
import './stickers.css'

// Los dibujos de cada sticker (hechos con CSS y SVG para que se vean nítidos a cualquier tamaño)
const Agus = () => (
  <div className="st-agus-adentro">
    {Array.from({ length: 8 }, (_, i) => <span key={i}>AGUS</span>)}
    <small>agus romano</small>
  </div>
)

const Agustina = () => <span className="st-agustina-texto">Agustina</span>

const Romana = () => (
  <>
    <svg viewBox="0 0 100 100" className="st-romana-estrella" aria-hidden="true">
      <path d="M50 0 L60 40 L100 50 L60 60 L50 100 L40 60 L0 50 L40 40 Z" />
    </svg>
    <span className="st-romana-texto">la romana</span>
  </>
)

const Corazon = () => (
  <>
    <svg viewBox="0 0 100 100" className="st-corazon-dibujo" aria-hidden="true">
      <path d="M50 88 C20 66 10 48 18 34 C26 20 44 24 50 40 C56 24 74 20 82 34 C90 48 80 66 50 88 Z" />
      <path d="M42 28 C38 16 30 10 24 8 M58 28 C62 16 70 10 76 8" />
      <circle cx="40" cy="50" r="3" className="relleno" />
      <circle cx="60" cy="50" r="3" className="relleno" />
      <path d="M42 62 Q50 70 58 62" />
    </svg>
    <small>agus romano</small>
  </>
)

const Manzana = () => (
  <>
    <svg viewBox="0 0 100 100" className="st-manzana-dibujo" aria-hidden="true">
      <path className="cascara" d="M50 26 C40 16 18 18 16 44 C14 70 34 88 50 82 C66 88 86 70 84 44 C82 18 60 16 50 26 Z" />
      <path className="pulpa" d="M50 34 C42 26 26 28 25 46 C24 66 38 77 50 72 C62 77 76 66 75 46 C74 28 58 26 50 34 Z" />
      <path className="semilla" d="M44 50 C40 56 42 62 45 62 C48 62 48 56 44 50 Z" />
      <path className="semilla" d="M56 50 C60 56 58 62 55 62 C52 62 52 56 56 50 Z" />
      <path className="cabito" d="M50 26 C50 18 52 12 56 8" />
    </svg>
    <small>agus romano</small>
  </>
)

// Cada sticker: dónde está dentro de la plancha (x, y, ancho, alto, giro) y
// cómo queda cuando se despega (corrimiento dx / dy y giro nuevo).
const STICKERS = [
  { id: 'agus-rojo', nombre: 'AGUS rojo', clase: 'st-agus st-rojo', Dibujo: Agus, x: 42, y: 46, ancho: 158, alto: 227, giro: 0, dx: -14, dy: -18, giroDespegado: -9 },
  { id: 'agus-naranja', nombre: 'AGUS naranja', clase: 'st-agus st-naranja', Dibujo: Agus, x: 232, y: 46, ancho: 160, alto: 227, giro: 0, dx: 10, dy: -20, giroDespegado: 7 },
  { id: 'agustina', nombre: 'Agustina', clase: 'st-agustina', Dibujo: Agustina, x: 440, y: 40, ancho: 98, alto: 238, giro: 0, dx: 6, dy: -8, giroDespegado: 22 },
  { id: 'romana', nombre: 'la romana', clase: 'st-romana', Dibujo: Romana, x: 42, y: 322, ancho: 246, alto: 148, giro: 0, dx: -10, dy: -16, giroDespegado: -8 },
  { id: 'corazon', nombre: 'corazón', clase: 'st-corazon', Dibujo: Corazon, x: 312, y: 330, ancho: 230, alto: 150, giro: 0, dx: 62, dy: -10, giroDespegado: 16 },
  { id: 'manzana', nombre: 'manzana', clase: 'st-manzana', Dibujo: Manzana, x: 85, y: 556, ancho: 132, alto: 132, giro: 0, dx: 12, dy: -14, giroDespegado: 12 },
]

// Pantalla de los stickers: la plancha con mis stickers. Tocar uno lo despega (y otra vez lo vuelve a pegar).
export default function Stickers({ onCerrar }) {
  const { cerrando, cerrar } = useCierre(onCerrar)
  const [despegados, setDespegados] = useState([])

  // Esc cierra
  useEffect(() => {
    const teclear = (e) => e.key === 'Escape' && cerrar()
    window.addEventListener('keydown', teclear)
    return () => window.removeEventListener('keydown', teclear)
  }, [cerrando])

  const tocar = (id) => setDespegados((d) => (d.includes(id) ? d.filter((x) => x !== id) : [...d, id]))

  return (
    <div className={`fotos-fondo${cerrando ? ' cerrando' : ''}`} onClick={() => cerrar()}>
      <div className="plancha" style={{ left: m.hoja.x, top: m.hoja.y, width: m.hoja.ancho, height: m.hoja.alto }} onClick={(e) => e.stopPropagation()}>
        {STICKERS.map(({ id, nombre, clase, Dibujo, x, y, ancho, alto, giro, dx, dy, giroDespegado }) => {
          const despegado = despegados.includes(id)
          return (
            <button
              key={id}
              type="button"
              className={`sticker ${clase}${despegado ? ' despegado' : ''}`}
              aria-label={`sticker ${nombre}`}
              aria-pressed={despegado}
              style={{
                left: x, top: y, width: ancho, height: alto,
                transform: despegado ? `translate(${dx}px, ${dy}px) rotate(${giroDespegado}deg) scale(1.05)` : `rotate(${giro}deg)`,
              }}
              onClick={() => tocar(id)}
            >
              <Dibujo />
            </button>
          )
        })}
      </div>

      <div className="nota-stickers" style={{ left: m.nota.x, top: m.nota.y, width: m.nota.ancho }} onClick={(e) => e.stopPropagation()}>
        <p className="nota-etiqueta">Mis stickers</p>
        <p className="nota-stickers-texto">Después de años de coleccionar etiquetas de fruta, empecé a hacer las mías. Estos los diseñé yo.</p>
      </div>

      <p className="stickers-pista" style={{ left: m.pista.x, top: m.pista.y }}>tocá un sticker para despegarlo</p>
    </div>
  )
}
