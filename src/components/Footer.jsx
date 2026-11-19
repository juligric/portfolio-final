import { useEffect, useState } from 'react'
import Avatar from './Avatar.jsx'

function PixelFace() {
  return (
    <svg width="21" height="15" viewBox="0 0 21 15" shapeRendering="crispEdges" aria-hidden="true">
      <path fill="#1E3AB0" d="M2 1h4v2h2v2H5v2H3V5H1V3h1zM15 1h4v2h1v2h-2v2h-2V5h-2V3h1z" />
      <path fill="#CDEFEA" d="M5 3h11v2h2v4h-2v2H6V9H4V5h1z" />
      <path fill="#2A1F33" d="M7 6h2v2H7zm6 0h2v2h-2z" />
      <path fill="#F2559A" d="M9 9h4v2H9zM5 11h11v2H5z" />
      <path fill="#FFD43B" d="M9 13h4v2H9z" />
    </svg>
  )
}

function PixelSkate() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="15" viewBox="0 0 20 15" fill="none" shapeRendering="crispEdges" aria-hidden="true">
      <rect x="2.5" width="5" height="1.25" fill="#2A1F33" />
      <rect x="2.5" y="1.25" width="1.25" height="1.25" fill="#2A1F33" />
      <rect x="3.75" y="1.25" width="2.5" height="1.25" fill="#F2559A" />
      <rect x="6.25" y="1.25" width="1.25" height="1.25" fill="#2A1F33" />
      <rect x="2.5" y="2.5" width="1.25" height="1.25" fill="#2A1F33" />
      <rect x="3.75" y="2.5" width="2.5" height="1.25" fill="#F2559A" />
      <rect x="6.25" y="2.5" width="1.25" height="1.25" fill="#2A1F33" />
      <rect x="2.5" y="3.75" width="1.25" height="1.25" fill="#2A1F33" />
      <rect x="3.75" y="3.75" width="2.5" height="1.25" fill="#F2559A" />
      <rect x="6.25" y="3.75" width="5" height="1.25" fill="#2A1F33" />
      <rect x="2.5" y="5" width="1.25" height="1.25" fill="#2A1F33" />
      <rect x="3.75" y="5" width="6.25" height="1.25" fill="#F2559A" />
      <rect x="10" y="5" width="2.5" height="1.25" fill="#2A1F33" />
      <rect x="2.5" y="6.25" width="1.25" height="1.25" fill="#2A1F33" />
      <rect x="3.75" y="6.25" width="7.5" height="1.25" fill="#F2559A" />
      <rect x="11.25" y="6.25" width="3.75" height="1.25" fill="#2A1F33" />
      <rect x="2.5" y="7.5" width="1.25" height="1.25" fill="#2A1F33" />
      <rect x="3.75" y="7.5" width="10" height="1.25" fill="#F2559A" />
      <rect x="13.75" y="7.5" width="2.5" height="1.25" fill="#2A1F33" />
      <rect x="2.5" y="8.75" width="15" height="1.25" fill="#2A1F33" />
      <rect x="2.5" y="10" width="15" height="1.25" fill="#FFD43B" />
      <rect x="3.75" y="11.25" width="2.5" height="1.25" fill="#2A1F33" />
      <rect x="13.75" y="11.25" width="2.5" height="1.25" fill="#2A1F33" />
      <rect x="2.5" y="12.5" width="1.25" height="1.25" fill="#2A1F33" />
      <rect x="3.75" y="12.5" width="2.5" height="1.25" fill="#86DCD2" />
      <rect x="6.25" y="12.5" width="1.25" height="1.25" fill="#2A1F33" />
      <rect x="12.5" y="12.5" width="1.25" height="1.25" fill="#2A1F33" />
      <rect x="13.75" y="12.5" width="2.5" height="1.25" fill="#86DCD2" />
      <rect x="16.25" y="12.5" width="1.25" height="1.25" fill="#2A1F33" />
      <rect x="3.75" y="13.75" width="2.5" height="1.25" fill="#2A1F33" />
      <rect x="13.75" y="13.75" width="2.5" height="1.25" fill="#2A1F33" />
    </svg>
  )
}

function getTime() {
  return new Intl.DateTimeFormat('es-AR', {
    timeZone: 'America/Argentina/Buenos_Aires',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(new Date())
}

const FOOTER_PARTS = {
  bar: { x: -5.5540771484375, y: 7.5694580078125, width: '100%', height: 42, bg: '#F4ECDD' },
  home: { x: 10.316619873046875, y: -2.79583740234375, width: 116, height: 28, bg: '#F2559A', color: '#FFFFFF', fontSize: 18 },
  welcome: { x: 9.1318359375, y: -3.0460205078125, width: 110, height: 32, bg: '#eaecdd', color: '#2A1F33', fontSize: 15 },
  face: { x: -9.0277099609375, y: -2.91339111328125, width: 21, height: 15 },
  skate: { x: -12.19970703125, y: -2.2320556640625, width: 20, height: 15 },
  clock: { x: -2.2470703125, y: -3.28460693359375, width: 58, height: 20, color: '#2A1F33', fontSize: 17 },
}

export default function Footer() {
  const [time, setTime] = useState(getTime)
  const [parts, setParts] = useState(() => {
    try { return { ...FOOTER_PARTS, ...JSON.parse(localStorage.getItem('footer-parts-v2')) } }
    catch { return FOOTER_PARTS }
  })
  const [selected, setSelected] = useState('bar')
  const [editorOpen, setEditorOpen] = useState(true)
  const [editorPos, setEditorPos] = useState(() => {
    try { return JSON.parse(localStorage.getItem('footer-editor-position')) ?? { left: 16, top: 80 } }
    catch { return { left: 16, top: 80 } }
  })
  const [copied, setCopied] = useState(false)

  const updatePart = (name, changes) => {
    setParts((current) => {
      const next = { ...current, [name]: { ...current[name], ...changes } }
      localStorage.setItem('footer-parts-v2', JSON.stringify(next))
      return next
    })
  }

  const dragPart = (event, name) => {
    if (event.button !== 0) return
    event.preventDefault()
    event.stopPropagation()
    setSelected(name)
    const initial = parts[name]
    const startX = event.clientX
    const startY = event.clientY
    const move = (e) => updatePart(name, {
      x: initial.x + e.clientX - startX,
      y: initial.y + e.clientY - startY,
    })
    const done = () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', done)
    }
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', done)
  }

  const partStyle = (name) => {
    const part = parts[name]
    return {
      width: part.width,
      height: part.height,
      background: part.bg,
      color: part.color,
      fontSize: part.fontSize,
      transform: `translate(${part.x}px, ${part.y}px)`,
    }
  }

  const active = parts[selected]
  const copyCode = async () => {
    await navigator.clipboard.writeText(`const FOOTER_PARTS = ${JSON.stringify(parts, null, 2)}`)
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1800)
  }
  const dragEditor = (event) => {
    if (event.button !== 0 || event.target.closest('button')) return
    event.preventDefault()
    const x = event.clientX
    const y = event.clientY
    const initial = editorPos
    const move = (e) => {
      const next = { left: initial.left + e.clientX - x, top: initial.top + e.clientY - y }
      setEditorPos(next)
      localStorage.setItem('footer-editor-position', JSON.stringify(next))
    }
    const done = () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', done)
    }
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', done)
  }

  const partNames = { bar: 'Barra', home: 'Inicio', welcome: 'Bienvenida', face: 'Dibujo 1', skate: 'Dibujo 2', clock: 'Hora' }

  useEffect(() => {
    const timer = window.setInterval(() => setTime(getTime()), 15000)
    return () => window.clearInterval(timer)
  }, [])

  return (
    <>
    <nav
      className="desktop-footer"
      aria-label="Barra inferior"
      style={{ width: parts.bar.width, height: parts.bar.height, background: parts.bar.bg, transform: `translate(${parts.bar.x}px, ${parts.bar.y}px)` }}
      onPointerDown={(e) => { if (e.target === e.currentTarget) dragPart(e, 'bar') }}
    >
      <div className="footer-tabs">
        <button className="footer-home footer-piece" type="button" style={partStyle('home')} onPointerDown={(e) => dragPart(e, 'home')}>
          <Avatar />
          <span>Inicio</span>
        </button>
        <button className="footer-welcome footer-piece" type="button" style={partStyle('welcome')} onPointerDown={(e) => dragPart(e, 'welcome')}>Bienvenida</button>
      </div>
      <div className="footer-tray">
        <span className="footer-piece" style={partStyle('face')} onPointerDown={(e) => dragPart(e, 'face')}><PixelFace /></span>
        <span className="footer-piece" style={partStyle('skate')} onPointerDown={(e) => dragPart(e, 'skate')}><PixelSkate /></span>
        <time className="footer-clock footer-piece" style={partStyle('clock')} onPointerDown={(e) => dragPart(e, 'clock')}>{time}</time>
      </div>
    </nav>
    <aside className={`footer-editor${editorOpen ? '' : ' is-collapsed'}`} style={{ left: editorPos.left, top: editorPos.top }} onPointerDown={(e) => e.stopPropagation()}>
      <header className="footer-editor-header" onPointerDown={dragEditor}>
        <strong>Editor del footer</strong>
        <button type="button" onClick={() => setEditorOpen((open) => !open)}>{editorOpen ? '−' : '+'}</button>
      </header>
      {editorOpen && <div className="footer-editor-body">
        <label>Componente
          <select value={selected} onChange={(e) => setSelected(e.target.value)}>
            {Object.entries(partNames).map(([key, label]) => <option key={key} value={key}>{label}</option>)}
          </select>
        </label>
        <div className="footer-editor-grid">
          <label>X <input type="number" value={active.x} onChange={(e) => updatePart(selected, { x: Number(e.target.value) })} /></label>
          <label>Y <input type="number" value={active.y} onChange={(e) => updatePart(selected, { y: Number(e.target.value) })} /></label>
          <label>Ancho <input type="number" value={active.width === '100%' ? window.innerWidth : active.width} onChange={(e) => updatePart(selected, { width: Number(e.target.value) })} /></label>
          <label>Alto <input type="number" value={active.height} onChange={(e) => updatePart(selected, { height: Number(e.target.value) })} /></label>
        </div>
        {active.bg && <label>Fondo <input type="color" value={active.bg} onChange={(e) => updatePart(selected, { bg: e.target.value })} /></label>}
        {active.color && <label>Texto <input type="color" value={active.color} onChange={(e) => updatePart(selected, { color: e.target.value })} /></label>}
        {active.fontSize && <label>Tamaño de letra <input type="number" value={active.fontSize} onChange={(e) => updatePart(selected, { fontSize: Number(e.target.value) })} /></label>}
        <button type="button" onClick={() => { localStorage.removeItem('footer-parts-v2'); setParts(FOOTER_PARTS) }}>Restablecer footer</button>
        <button type="button" onClick={copyCode}>{copied ? '¡Código copiado!' : 'Copiar diseño al código'}</button>
      </div>}
    </aside>
    </>
  )
}
