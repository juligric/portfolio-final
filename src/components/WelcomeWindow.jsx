import { useState } from 'react'
import Avatar from './Avatar.jsx'
import { useSalida } from './useSalida.js'
import './ventana.css' // animación de abrir y cerrar

const DEFAULT_PARTS = {
  panel: { x: 0, y: 28, width: 160, height: 324 },
  avatar: { x: 28, y: 57, width: 96, height: 96 },
  titlebar: { x: 0, y: 0, width: 572, height: 28 },
  greeting: { x: 180, y: 48, width: 350, height: 24, fontSize: 15, color: '#8A7D6B' },
  title: { x: 180, y: 72, width: 360, height: 60, fontSize: 42, color: '#2A1F33' },
  description: { x: 180, y: 145, width: 354, height: 58, fontSize: 16, color: '#2A1F33' },
  tip: { x: 180, y: 218, width: 354, height: 60, fontSize: 16, color: '#2A1F33' },
  start: { x: 380, y: 300, width: 130, height: 42, fontSize: 14 },
  minimize: { x: 446, y: 3, width: 22, height: 22 },
  maximize: { x: 470, y: 3, width: 22, height: 22 },
  close: { x: 494, y: 3, width: 22, height: 22 },
}

export default function WelcomeWindow({ onClose, onMinimize, z, onEnfocar }) {
  const salida = useSalida(onClose, onMinimize)
  const [parts] = useState(() => {
    try { return { ...DEFAULT_PARTS, ...JSON.parse(localStorage.getItem('welcome-parts-v3')) } }
    catch { return DEFAULT_PARTS }
  })
  const [windowPosition, setWindowPosition] = useState(() => {
    try { return JSON.parse(localStorage.getItem('welcome-window-position-v4')) ?? { left: 436, top: 274 } }
    catch { return { left: 436, top: 274 } }
  })
  const [windowSize] = useState(() => {
    try { return JSON.parse(localStorage.getItem('welcome-window-size-v3')) ?? { width: 568, height: 352 } }
    catch { return { width: 568, height: 352 } }
  })
  const [maximized, setMaximized] = useState(false)

  const dragWindow = (event) => {
    if (event.button !== 0) return
    event.preventDefault()
    event.stopPropagation()
    onEnfocar?.()
    const scale = event.currentTarget.closest('.stage').getBoundingClientRect().width / 1440
    const startX = event.clientX
    const startY = event.clientY
    const start = windowPosition
    const move = (e) => {
      const next = {
        left: start.left + (e.clientX - startX) / scale,
        top: start.top + (e.clientY - startY) / scale,
      }
      setWindowPosition(next)
      localStorage.setItem('welcome-window-position-v4', JSON.stringify(next))
    }
    const done = () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', done)
    }
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', done)
  }

  const styleFor = (id) => {
    const item = parts[id]
    return { left: item.x, top: item.y, width: item.width, height: item.height }
  }
  const stopWindowDrag = (event) => event.stopPropagation()

  return (
    <section
      className={`welcome-window${maximized ? ' is-maximized' : ''}${salida.saliendo ? ' saliendo' : ''}`}
      onAnimationEnd={salida.alTerminar}
      onPointerDown={onEnfocar}
      style={{ zIndex: z, left: windowPosition.left, top: windowPosition.top, width: windowSize.width, height: windowSize.height }}
      aria-label="Bienvenida a Windows 26"
    >
      <header className="welcome-titlebar" style={styleFor('titlebar')} onPointerDown={dragWindow}>
        <Avatar />
        <span>Bienvenida</span>
        <div className="welcome-window-controls">
          <button type="button" style={styleFor('minimize')} aria-label="Minimizar" onPointerDown={stopWindowDrag} onClick={salida.minimizar}>_</button>
          <button type="button" style={styleFor('maximize')} aria-label="Maximizar" onPointerDown={stopWindowDrag} onClick={() => setMaximized((value) => !value)}>□</button>
          <button type="button" style={styleFor('close')} aria-label="Cerrar" onPointerDown={stopWindowDrag} onClick={salida.cerrar}>×</button>
        </div>
      </header>
      <div className="welcome-side-panel" style={styleFor('panel')} />
      <div className="welcome-large-avatar" style={styleFor('avatar')}><Avatar /></div>
      <p className="welcome-greeting" style={{ ...styleFor('greeting'), fontSize: parts.greeting.fontSize, color: parts.greeting.color }}>Bienvenido a</p>
      <h1 className="welcome-heading" style={{ ...styleFor('title'), fontSize: parts.title.fontSize, color: parts.title.color }}>Windows <span>26</span></h1>
      <p className="welcome-description" style={{ ...styleFor('description'), fontSize: parts.description.fontSize, color: parts.description.color }}>Hacé doble clic en cualquier carpeta para conocer a Juli: sus proyectos, títulos y hobbies.</p>
      <p className="welcome-tip" style={{ ...styleFor('tip'), fontSize: parts.tip.fontSize, color: parts.tip.color }}>Tip: Hay secretos escondidos dentro de todo mi Windows. Te desafío a que encuentres todos.</p>
      <button className="welcome-start" style={{ ...styleFor('start'), fontSize: parts.start.fontSize }} type="button" onClick={salida.cerrar}>Empezar</button>
    </section>
  )
}
