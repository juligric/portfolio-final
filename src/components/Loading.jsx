import { useEffect, useState } from 'react'
import Avatar from './Avatar.jsx'

const COLORS = ['#F2559A', '#FF8A2A', '#FFD43B', '#86DCD2'] // rosa, naranja, amarillo, menta
const BLOCKS = 18
const PARTS = ['cargando creatividad...', 'compilando patines...', 'esquivando bugs...']

// El diseño es de 1440x900. Todo está medido en esas unidades y el
// "escenario" se escala para entrar en la ventana (ver .stage en index.css).
const DESIGN_W = 1440
const DESIGN_H = 900

function useScale() {
  const calc = () => Math.min(window.innerWidth / DESIGN_W, window.innerHeight / DESIGN_H)
  const [scale, setScale] = useState(calc)
  useEffect(() => {
    const onResize = () => setScale(calc())
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])
  return scale
}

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

export default function Loading() {
  const scale = useScale()

  // la barra: va sumando un cuadradito de color cada tanto y vuelve a empezar
  const [filled, setFilled] = useState(0)
  useEffect(() => {
    const id = setInterval(() => setFilled((n) => (n >= BLOCKS + 3 ? 0 : n + 1)), 180)
    return () => clearInterval(id)
  }, [])

  // el texto: aparece parte por parte, desaparece todo y vuelve a aparecer
  const [step, setStep] = useState(0)
  useEffect(() => {
    const id = setInterval(() => setStep((s) => (s + 1) % (PARTS.length + 2)), 900)
    return () => clearInterval(id)
  }, [])
  const visible = step <= PARTS.length ? step : 0

  return (
    <main className="loading">
      <div className="stage" style={{ transform: `translate(-50%, -50%) scale(${scale})` }}>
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
      </div>
    </main>
  )
}
