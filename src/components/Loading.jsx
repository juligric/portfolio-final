import { useEffect, useState } from 'react'
import Avatar from './Avatar.jsx'
import Stage from './Stage.jsx'

const COLORS = ['#F2559A', '#FF8A2A', '#FFD43B', '#86DCD2'] // rosa, naranja, amarillo, menta
const BLOCKS = 18
const PARTS = ['cargando creatividad...', 'compilando patines...', 'esquivando bugs...']

// flor = 5 ovalos (petalos) girados alrededor de un mismo centro
function Flower({ className }) {
  return (
    <div className={`flower ${className}`}>
      {[0, 1, 2, 3, 4].map((i) => (
        <span key={i} className="petal" style={{ transform: `rotate(${i * 72}deg)` }} />
      ))}
    </div>
  )
}

export default function Loading({ onDone }) {
  // la barra: va sumando un cuadradito de color cada tanto; cuando se llena, avisa (onDone)
  const [filled, setFilled] = useState(0)
  useEffect(() => {
    if (filled >= BLOCKS) {
      const id = setTimeout(onDone, 700)
      return () => clearTimeout(id)
    }
    const id = setTimeout(() => setFilled(filled + 1), 180)
    return () => clearTimeout(id)
  }, [filled])

  // el texto: aparece parte por parte, desaparece todo y vuelve a aparecer
  const [step, setStep] = useState(0)
  useEffect(() => {
    const id = setInterval(() => setStep((s) => (s + 1) % (PARTS.length + 2)), 900)
    return () => clearInterval(id)
  }, [])
  const visible = step <= PARTS.length ? step : 0

  return (
    <Stage>
        <Flower className="flower-pink" />
        <Flower className="flower-mint" />
        <div className="circle circle-yellow" />
        <div className="circle circle-orange" />

        <div className="avatar-box">
          <Avatar />
        </div>
        <h1 className="title">
          Windows <span>26</span>
        </h1>
        <p className="subtitle">portfolio de juli gric</p>

        <div className="bar">
          {Array.from({ length: BLOCKS }, (_, i) => (
            <span
              key={i}
              className="block"
              style={{ background: COLORS[i % COLORS.length], opacity: i < filled ? 1 : 0 }}
            />
          ))}
        </div>

        <p className="status">
          {PARTS.map((text, i) => (
            <span key={text} style={{ opacity: i < visible ? 1 : 0 }}>
              {text}{' '}
            </span>
          ))}
        </p>

        <footer>© 2026 JULI GRIC CORP. TODOS LOS BUGS RESERVADOS.</footer>
    </Stage>
  )
}
