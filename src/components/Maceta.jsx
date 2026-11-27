import { useEffect, useState } from 'react'
import { modalMaceta as m } from '../medidas.js'
import { useCierre } from './useCierre.js'
import './fotos.css' // el fondo oscuro es el mismo que el de las fotos
import './maceta.css'

const ETAPAS = 3 // 0 = solo tierra · 1 = planta chiquita · 2 = planta grande
const TAMANIOS = [0, 0.55, 1.08] // qué tan grande se ve la planta en cada etapa

// Una hoja: sale del centro (0, 0) hacia arriba
const HOJA = 'M0 0 C 20 -22 26 -70 0 -118 C -26 -70 -20 -22 0 0 Z'

// La planta dibujada: una ronda de hojas largas y otra de hojas cortas encima
function Planta() {
  const afuera = Array.from({ length: 9 }, (_, i) => i * 40)
  const adentro = Array.from({ length: 6 }, (_, i) => i * 60 + 20)
  return (
    <svg viewBox="-130 -130 260 260" className="planta-dibujo" aria-hidden="true">
      <defs>
        <linearGradient id="hoja-verde" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#2c5e1c" />
          <stop offset="0.6" stopColor="#5f9a2b" />
          <stop offset="1" stopColor="#b5cf45" />
        </linearGradient>
      </defs>
      {afuera.map((g) => (
        <g key={`a${g}`} transform={`rotate(${g})`}>
          <path d={HOJA} className="hoja" />
          <path d="M0 -6 L0 -110" className="nervio" />
        </g>
      ))}
      {adentro.map((g) => (
        <g key={`b${g}`} transform={`rotate(${g}) scale(0.62)`}>
          <path d={HOJA} className="hoja hoja-adentro" />
          <path d="M0 -6 L0 -110" className="nervio" />
        </g>
      ))}
    </svg>
  )
}

// Pantalla de la maceta (Rooty): hay que regar y darle sol para que la planta crezca
export default function Maceta({ onCerrar }) {
  const { cerrando, cerrar } = useCierre(onCerrar)
  const [etapa, setEtapa] = useState(0)
  const [agua, setAgua] = useState(false)
  const [sol, setSol] = useState(false)

  // Esc cierra
  useEffect(() => {
    const teclear = (e) => e.key === 'Escape' && cerrar()
    window.addEventListener('keydown', teclear)
    return () => window.removeEventListener('keydown', teclear)
  }, [cerrando])

  // Cuando tiene agua y sol, crece una etapa (y vuelve a necesitar las dos cosas)
  useEffect(() => {
    if (!agua || !sol) return
    const t = setTimeout(() => {
      setEtapa((e) => Math.min(ETAPAS - 1, e + 1))
      setAgua(false)
      setSol(false)
    }, 450)
    return () => clearTimeout(t)
  }, [agua, sol])

  const crecida = etapa === ETAPAS - 1
  const replantar = () => { setEtapa(0); setAgua(false); setSol(false) }

  let pista = 'regá y dale sol para que crezca'
  if (crecida) pista = '¡mirá cómo creció!'
  else if (agua) pista = 'ahora dale sol'
  else if (sol) pista = 'ahora regala'

  return (
    <div className={`fotos-fondo${cerrando ? ' cerrando' : ''}`} onClick={() => cerrar()}>
      <div
        className={`maceta-grande${agua ? ' mojada' : ''}${sol ? ' con-sol' : ''}`}
        style={{ left: m.maceta.x, top: m.maceta.y, width: m.maceta.diametro, height: m.maceta.diametro }}
        onClick={(e) => e.stopPropagation()}
      >
        <img src="/objetos/maceta.png" alt="maceta" draggable="false" />
        <div className="planta" style={{ transform: `scale(${TAMANIOS[etapa]})` }}>
          <Planta />
        </div>
      </div>

      <div className="nota-rooty" style={{ left: m.nota.x, top: m.nota.y, width: m.nota.ancho }} onClick={(e) => e.stopPropagation()}>
        <p className="nota-etiqueta">Rooty</p>
        <p className="nota-rooty-texto">En 3er año programé la web de Rooty, una maceta con sensores que te dice cómo cuidar tu planta. Línea por línea, en HTML, CSS y JavaScript, sin IA.</p>
      </div>

      <p className="maceta-pista" style={{ left: m.pista.x, top: m.pista.y }}>{pista}</p>

      <div className="maceta-botones" style={{ left: m.pista.x, top: m.botones.y }} onClick={(e) => e.stopPropagation()}>
        {crecida ? (
          <button type="button" className="boton-replantar" onClick={replantar}>plantar de nuevo</button>
        ) : (
          <>
            <button type="button" className={`boton-regar${agua ? ' hecho' : ''}`} aria-pressed={agua} onClick={() => setAgua(true)}>regar</button>
            <button type="button" className={`boton-sol${sol ? ' hecho' : ''}`} aria-pressed={sol} onClick={() => setSol(true)}>darle sol</button>
          </>
        )}
      </div>
    </div>
  )
}
