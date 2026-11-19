import { useRef, useState } from 'react'
import Avatar from './Avatar.jsx'

const DEFAULT_PARTS = {
  panel: { x: 15, y: 90, width: 388, height: 763, bg: '#F9C3D5' },
  avatar: { x: 80, y: 155, width: 240, height: 250 },
  greeting: { x: 455, y: 148, width: 560, height: 48, fontSize: 38, color: '#8A7D6B' },
  title: { x: 455, y: 205, width: 700, height: 92, fontSize: 72, color: '#2A1F33' },
  description: { x: 455, y: 350, width: 900, height: 140, fontSize: 34, color: '#2A1F33' },
  tip: { x: 455, y: 555, width: 900, height: 140, fontSize: 32, color: '#2A1F33' },
  start: { x: 1040, y: 748, width: 316, height: 78, fontSize: 28 },
  minimize: { x: 1205, y: 20, width: 54, height: 48 },
  maximize: { x: 1268, y: 20, width: 54, height: 48 },
  close: { x: 1331, y: 20, width: 54, height: 48 },
}

const PART_NAMES = {
  panel: 'Panel rosa', avatar: 'Avatar', greeting: 'Saludo', title: 'Título',
  description: 'Descripción', tip: 'Tip', start: 'Botón Empezar',
  minimize: 'Minimizar', maximize: 'Maximizar', close: 'Cerrar',
}

export default function WelcomeWindow({ onClose, onMinimize }) {
  const [parts, setParts] = useState(() => {
    try { return { ...DEFAULT_PARTS, ...JSON.parse(localStorage.getItem('welcome-parts-v2')) } }
    catch { return DEFAULT_PARTS }
  })
  const [windowPosition, setWindowPosition] = useState(() => {
    try { return JSON.parse(localStorage.getItem('welcome-window-position-v2')) ?? { left: 5, top: 5 } }
    catch { return { left: 5, top: 5 } }
  })
  const [windowSize, setWindowSize] = useState(() => {
    try { return JSON.parse(localStorage.getItem('welcome-window-size-v2')) ?? { width: 1430, height: 890 } }
    catch { return { width: 1430, height: 890 } }
  })
  const [selectedPart, setSelectedPart] = useState('panel')
  const [editorOpen, setEditorOpen] = useState(false)
  const [maximized, setMaximized] = useState(false)
  const suppressStartClick = useRef(false)
  const draggedPart = useRef(null)

  const updatePart = (id, changes) => {
    setParts((current) => {
      const next = { ...current, [id]: { ...current[id], ...changes } }
      localStorage.setItem('welcome-parts-v2', JSON.stringify(next))
      return next
    })
  }

  const dragPart = (event, id) => {
    if (event.button !== 0) return
    if (!['start', 'minimize', 'maximize', 'close'].includes(id)) event.preventDefault()
    event.stopPropagation()
    setSelectedPart(id)
    const scale = event.currentTarget.closest('.stage').getBoundingClientRect().width / 1440
    const startX = event.clientX
    const startY = event.clientY
    let moved = false
    const start = id === 'window'
      ? { left: windowPosition.left, top: windowPosition.top }
      : { left: parts[id].x, top: parts[id].y }
    const move = (e) => {
      if (Math.abs(e.clientX - startX) + Math.abs(e.clientY - startY) > 4) {
        moved = true
        draggedPart.current = id
      }
      if (id === 'start' && moved) suppressStartClick.current = true
      const next = {
        left: start.left + (e.clientX - startX) / scale,
        top: start.top + (e.clientY - startY) / scale,
      }
      if (id === 'window') {
        setWindowPosition(next)
        localStorage.setItem('welcome-window-position-v2', JSON.stringify(next))
      }
      else updatePart(id, { x: next.left, y: next.top })
    }
    const done = () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', done)
      if (id === 'start' && moved) window.setTimeout(() => { suppressStartClick.current = false }, 0)
    }
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', done)
  }

  const resizePart = (event, id) => {
    event.preventDefault()
    event.stopPropagation()
    setSelectedPart(id)
    const scale = event.currentTarget.closest('.stage').getBoundingClientRect().width / 1440
    const startX = event.clientX
    const startY = event.clientY
    const start = id === 'window'
      ? { width: windowSize.width, height: windowSize.height }
      : { width: parts[id].width, height: parts[id].height }
    const move = (e) => {
      const width = Math.max(24, Math.round(start.width + (e.clientX - startX) / scale))
      const height = Math.max(20, Math.round(start.height + (e.clientY - startY) / scale))
      if (id === 'window') {
        const next = { width, height }
        setWindowSize(next)
        localStorage.setItem('welcome-window-size-v2', JSON.stringify(next))
      } else updatePart(id, { width, height })
    }
    const done = () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', done)
    }
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', done)
  }

  const resizeHandle = (id) => editorOpen && selectedPart === id && (
    <span
      className="welcome-resize-handle"
      onPointerDown={(event) => resizePart(event, id)}
      onClick={(event) => { event.preventDefault(); event.stopPropagation() }}
      title="Arrastrá para cambiar el tamaño"
    />
  )

  const part = parts[selectedPart]
  const styleFor = (id) => {
    const item = parts[id]
    return { left: item.x, top: item.y, width: item.width, height: item.height }
  }
  const handleStartClick = (event) => {
    if (suppressStartClick.current || draggedPart.current === 'start') {
      suppressStartClick.current = false
      draggedPart.current = null
      event.preventDefault()
      return
    }
    onClose()
  }
  const handleControlClick = (id, action) => (event) => {
    if (draggedPart.current === id) {
      draggedPart.current = null
      event.preventDefault()
      return
    }
    action?.()
  }

  return (
    <>
      <button className="welcome-editor-toggle" type="button" onClick={() => setEditorOpen((open) => !open)}>
        {editorOpen ? 'Cerrar ajustes' : 'Ajustar bienvenida'}
      </button>
      {editorOpen && <aside className="welcome-layout-editor">
        <strong>Ajustar partes</strong>
        <label>Parte
          <select value={selectedPart} onChange={(e) => setSelectedPart(e.target.value)}>
            <option value="window">Ventana</option>
            {Object.entries(PART_NAMES).map(([id, label]) => <option key={id} value={id}>{label}</option>)}
          </select>
        </label>
        <div className="welcome-editor-grid">
          <label>X <input type="number" value={Math.round(selectedPart === 'window' ? windowPosition.left : part.x)} onChange={(e) => selectedPart === 'window' ? setWindowPosition((p) => { const next = { ...p, left: Number(e.target.value) }; localStorage.setItem('welcome-window-position-v2', JSON.stringify(next)); return next }) : updatePart(selectedPart, { x: Number(e.target.value) })} /></label>
          <label>Y <input type="number" value={Math.round(selectedPart === 'window' ? windowPosition.top : part.y)} onChange={(e) => selectedPart === 'window' ? setWindowPosition((p) => { const next = { ...p, top: Number(e.target.value) }; localStorage.setItem('welcome-window-position-v2', JSON.stringify(next)); return next }) : updatePart(selectedPart, { y: Number(e.target.value) })} /></label>
        </div>
        <div className="welcome-editor-grid">
          <label>Ancho <input type="number" value={selectedPart === 'window' ? windowSize.width : part.width} onChange={(e) => selectedPart === 'window' ? setWindowSize((current) => { const next = { ...current, width: Number(e.target.value) }; localStorage.setItem('welcome-window-size-v2', JSON.stringify(next)); return next }) : updatePart(selectedPart, { width: Number(e.target.value) })} /></label>
          <label>Alto <input type="number" value={selectedPart === 'window' ? windowSize.height : part.height} onChange={(e) => selectedPart === 'window' ? setWindowSize((current) => { const next = { ...current, height: Number(e.target.value) }; localStorage.setItem('welcome-window-size-v2', JSON.stringify(next)); return next }) : updatePart(selectedPart, { height: Number(e.target.value) })} /></label>
        </div>
        {['greeting', 'title', 'description', 'tip', 'start'].includes(selectedPart) && <label className="welcome-font-size-control">Tamaño de letra
          <input type="number" min="8" max="96" value={part.fontSize} onChange={(e) => updatePart(selectedPart, { fontSize: Number(e.target.value) })} />
        </label>}
      </aside>}

      <section
        className={`welcome-window${maximized ? ' is-maximized' : ''}`}
        style={{ left: windowPosition.left, top: windowPosition.top, width: windowSize.width, height: windowSize.height }}
        aria-label="Bienvenida a Windows 26"
      >
        <header className="welcome-titlebar" onPointerDown={(event) => dragPart(event, 'window')}>
          <Avatar />
          <span>Bienvenida</span>
          <div className="welcome-window-controls">
            <button type="button" style={styleFor('minimize')} aria-label="Minimizar" onPointerDown={(e) => dragPart(e, 'minimize')} onClick={handleControlClick('minimize', onMinimize)}>_</button>
            <button type="button" style={styleFor('maximize')} aria-label="Maximizar" onPointerDown={(e) => dragPart(e, 'maximize')} onClick={handleControlClick('maximize', () => setMaximized((value) => !value))}>□</button>
            <button type="button" style={styleFor('close')} aria-label="Cerrar" onPointerDown={(e) => dragPart(e, 'close')} onClick={handleControlClick('close', onClose)}>×</button>
          </div>
        </header>
        <div className="welcome-side-panel" style={styleFor('panel')} onPointerDown={(event) => dragPart(event, 'panel')}>{resizeHandle('panel')}</div>
        <div className="welcome-large-avatar" style={styleFor('avatar')} onPointerDown={(event) => dragPart(event, 'avatar')}><Avatar />{resizeHandle('avatar')}</div>
        <p className="welcome-greeting" style={{ ...styleFor('greeting'), fontSize: parts.greeting.fontSize, color: parts.greeting.color }} onPointerDown={(event) => dragPart(event, 'greeting')}>Bienvenido a{resizeHandle('greeting')}</p>
        <h1 className="welcome-heading" style={{ ...styleFor('title'), fontSize: parts.title.fontSize, color: parts.title.color }} onPointerDown={(event) => dragPart(event, 'title')}>Windows <span>26</span>{resizeHandle('title')}</h1>
        <p className="welcome-description" style={{ ...styleFor('description'), fontSize: parts.description.fontSize, color: parts.description.color }} onPointerDown={(event) => dragPart(event, 'description')}>Hacé doble clic en cualquier carpeta para conocer a Juli: sus proyectos, títulos y hobbies.{resizeHandle('description')}</p>
        <p className="welcome-tip" style={{ ...styleFor('tip'), fontSize: parts.tip.fontSize, color: parts.tip.color }} onPointerDown={(event) => dragPart(event, 'tip')}>Tip: Hay secretos escondidos dentro de todo mi Windows. Te desafío a que encuentres todos.{resizeHandle('tip')}</p>
        <button className="welcome-start" style={{ ...styleFor('start'), fontSize: parts.start.fontSize }} type="button" onPointerDown={(event) => dragPart(event, 'start')} onClick={handleStartClick}>Empezar{resizeHandle('start')}</button>
        {resizeHandle('window')}
      </section>
    </>
  )
}
