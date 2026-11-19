import { useEffect, useState } from 'react'
import Avatar from './Avatar.jsx'

const COLORS = ['#e5679d', '#f29340', '#fad552', '#9edcd4'] // rosa, naranja, amarillo, menta
const BLOCKS = 20
const PARTS = ['cargando creatividad...', 'compilando patinaje...', 'arreglando bugs...']

export default function Loading() {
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
      <div className="deco flower flower-pink" />
      <div className="deco flower flower-mint" />
      <div className="deco circle circle-yellow" />
      <div className="deco circle circle-orange" />

      <Avatar />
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
    </main>
  )
}
