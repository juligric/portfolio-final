import { useRef, useState } from 'react'

const COLOR = '#b22d5a'

// Hoja para dibujar: sobre la línea punteada se dibuja con el mouse o el dedo.
// "pegarlo" manda el dibujo (sin la línea punteada) a onPegar.
export default function Corazoncito({ onPegar }) {
  const lienzo = useRef(null)
  const dibujando = useRef(false)
  const [hayDibujo, setHayDibujo] = useState(false)
  const [nombre, setNombre] = useState('')

  // Posición del dedo/mouse dentro del lienzo (sirve aunque el escenario esté achicado)
  const punto = (e) => {
    const c = lienzo.current
    const r = c.getBoundingClientRect()
    return { x: ((e.clientX - r.left) * c.width) / r.width, y: ((e.clientY - r.top) * c.height) / r.height }
  }

  const empezar = (e) => {
    const ctx = lienzo.current.getContext('2d')
    const { x, y } = punto(e)
    e.currentTarget.setPointerCapture(e.pointerId)
    dibujando.current = true
    ctx.strokeStyle = COLOR
    ctx.fillStyle = COLOR
    ctx.lineWidth = 9
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    ctx.beginPath()
    ctx.arc(x, y, 4.5, 0, Math.PI * 2) // un puntito si solo hace un toque
    ctx.fill()
    ctx.beginPath()
    ctx.moveTo(x, y)
    setHayDibujo(true)
  }

  const mover = (e) => {
    if (!dibujando.current) return
    const ctx = lienzo.current.getContext('2d')
    const { x, y } = punto(e)
    ctx.lineTo(x, y)
    ctx.stroke()
  }

  const soltar = () => { dibujando.current = false }

  const borrar = () => {
    const c = lienzo.current
    c.getContext('2d').clearRect(0, 0, c.width, c.height)
    setHayDibujo(false)
  }

  const pegar = () => {
    if (!hayDibujo) return
    // Se guarda una versión chiquita del dibujo
    const chico = document.createElement('canvas')
    chico.width = 150
    chico.height = 150
    chico.getContext('2d').drawImage(lienzo.current, 0, 0, 150, 150)
    onPegar({ img: chico.toDataURL('image/png'), nombre: nombre.trim() || 'anónimo' })
    borrar()
    setNombre('')
  }

  return (
    <div className="corazoncito">
      <div className="corazoncito-hoja">
        {/* La línea punteada para seguir */}
        <svg viewBox="0 0 295 295" className="corazoncito-guia" aria-hidden="true">
          <path d="M147 85 C134 50 82 50 72 94 C65 134 112 178 147 214 L162 272" />
          <path d="M147 85 C160 50 212 50 222 94 C229 134 182 178 147 214 L132 272" />
        </svg>
        <canvas
          ref={lienzo}
          width={590}
          height={590}
          onPointerDown={empezar}
          onPointerMove={mover}
          onPointerUp={soltar}
          onPointerCancel={soltar}
        />
      </div>
      <input
        className="corazoncito-nombre"
        placeholder="tu nombre"
        maxLength={20}
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
      />
      <div className="corazoncito-botones">
        <button type="button" className="boton-borrar" onClick={borrar}>borrar</button>
        <button type="button" className="boton-pegar" onClick={pegar} disabled={!hayDibujo}>pegarlo ♡</button>
      </div>
    </div>
  )
}
