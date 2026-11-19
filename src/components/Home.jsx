import { useState } from 'react'
import Stage from './Stage.jsx'
import Footer from './Footer.jsx'

// Fondo de la 2da pantalla (1440 x 900).
// Círculos: left/top = esquina de arriba a la izquierda, size = diámetro.
// Flores:   left/top = CENTRO de la flor, len/wid = largo y ancho de cada
//           pétalo, rot = giro. Cada flor son 5 óvalos girados 72° entre sí.
// color = color base y alpha = opacidad (por eso se oscurece donde se cruzan).
// El orden de la lista es el orden de las capas (el último queda arriba).
const SHAPES = [
  { type: 'circle', left: 108.68972557074045, top: 81.09101770195991, size: 170, color: '249,195,213', alpha: 0.39 },
  { type: 'circle', left: 665.0141983827882, top: 17.21656519093085, size: 229, color: '255,212,59', alpha: 0.32 },
  { type: 'circle', left: 570, top: 259, size: 139, color: '205,239,234', alpha: 0.37 },
  { type: 'circle', left: 775.2042564322524, top: 629.3462719667151, size: 279, color: '255,212,59', alpha: 0.28 },
  { type: 'circle', left: 1036.4304344418015, top: 733.7260833301774, size: 209, color: '242,85,154', alpha: 0.29 },
  { type: 'circle', left: 1442.8599590808967, top: 759.7183125757986, size: 241, color: '134,220,210', alpha: 0.26 },

  { type: 'flower', left: 1298.6437933048032, top: 174.97676259962253, len: 318, wid: 149, rot: 35.5, color: '134,220,210', alpha: 0.27 },
  { type: 'flower', left: 1521.7476561350911, top: 91.46981577596131, len: 172, wid: 83, rot: 23.2, color: '30,58,176', alpha: 0.35 },
  {
    type: 'flower', left: 1402.4360174421422, top: 564.9660968583182,
    len: 201, wid: 91, rot: 70, color: '242,85,154', alpha: 0.25,
    petals: Array.from({ length: 5 }, () => ({ len: 200, wid: 96, angle: 0, x: 0, y: 0 })),
  },
  {
    type: 'flower', left: 13.861328629016294, top: 834.2559654609653,
    len: 417, wid: 204, rot: 48, color: '249,195,213', alpha: 0.39,
    petals: [
      { len: 440, wid: 200, angle: 4, x: 0, y: 0 },
      { len: 440, wid: 200, angle: -20, x: 0, y: 0 },
      { len: 417, wid: 204, angle: 0, x: 0, y: 0 },
      { len: 417, wid: 204, angle: 0, x: 0, y: 0 },
      { len: 440, wid: 200, angle: -2, x: 0, y: 0 },
    ],
  },
  {
    type: 'flower', left: 359.88841045225035, top: 905.4756471445141,
    len: 323, wid: 148, rot: 52.3, color: '255,138,42', alpha: 0.28,
    petals: [
      { len: 320, wid: 150, angle: 7, x: 0, y: 0 },
      { len: 323, wid: 148, angle: 0, x: 0, y: 0 },
      { len: 323, wid: 148, angle: 0, x: 0, y: 0 },
      { len: 323, wid: 148, angle: 0, x: 0, y: 0 },
      { len: 320, wid: 150, angle: -2.3, x: 0, y: 0 },
    ],
  },
]

function Shape({ s }) {
  const color = `rgba(${s.color}, ${s.alpha})`
  if (s.type === 'circle') {
    return (
      <div
        className="bg-circle"
        style={{ left: s.left, top: s.top, width: s.size, height: s.size, background: color }}
      />
    )
  }
  return (
    <div className="bg-flower" style={{ left: s.left, top: s.top }}>
      {[0, 1, 2, 3, 4].map((i) => {
        const petal = s.petals?.[i]
        const len = petal?.len ?? s.len
        const wid = petal?.wid ?? s.wid
        const angle = s.rot + i * 72 + (petal?.angle ?? 0)
        return (
        <span
          key={i}
          className="bg-petal"
          style={{
            width: wid,
            height: len,
            left: -wid / 2 + (petal?.x ?? 0),
            bottom: petal?.y ?? 0,
            background: color,
            transform: `rotate(${angle}deg)`,
          }}
        />
        )
      })}
    </div>
  )
}

export default function Home() {
  const [shapes, setShapes] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('home-shapes-v2'))
      return Array.isArray(saved) && saved.length === SHAPES.length ? saved : SHAPES
    } catch {
      return SHAPES
    }
  })
  const [selected, setSelected] = useState(0)
  const [selectedPetal, setSelectedPetal] = useState(0)
  const [configCopied, setConfigCopied] = useState(false)
  const [editorPosition, setEditorPosition] = useState(() => {
    try { return JSON.parse(localStorage.getItem('home-editor-position')) ?? { left: 16, top: 380 } }
    catch { return { left: 16, top: 380 } }
  })
  const [editorMinimized, setEditorMinimized] = useState(false)

  const editShape = (index, changes) => {
    setShapes((current) => {
      const next = current.map((shape, i) => i === index ? { ...shape, ...changes } : shape)
      localStorage.setItem('home-shapes-v2', JSON.stringify(next))
      return next
    })
  }

  const startDrag = (event, index) => {
    if (event.button !== 0) return
    event.preventDefault()
    event.stopPropagation()
    setSelected(index)
    const stage = event.currentTarget.closest('.stage')
    const scale = stage.getBoundingClientRect().width / 1440
    const shape = shapes[index]
    const originX = event.clientX
    const originY = event.clientY
    const startLeft = shape.type === 'circle' ? shape.left + shape.size / 2 : shape.left
    const startTop = shape.type === 'circle' ? shape.top + shape.size / 2 : shape.top
    const move = (e) => {
      const x = startLeft + (e.clientX - originX) / scale
      const y = startTop + (e.clientY - originY) / scale
      editShape(index, shape.type === 'circle'
        ? { left: x - shape.size / 2, top: y - shape.size / 2 }
        : { left: x, top: y })
    }
    const done = () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', done)
    }
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', done)
  }

  const active = shapes[selected]
  const hexColor = `#${active.color.match(/\d+/g).map((v) => Number(v).toString(16).padStart(2, '0')).join('')}`
  const petal = active.type === 'flower' ? (active.petals?.[selectedPetal] ?? { len: active.len, wid: active.wid, angle: 0, x: 0, y: 0 }) : null
  const editPetal = (changes) => {
    const petals = Array.from({ length: 5 }, (_, i) => active.petals?.[i] ?? { len: active.len, wid: active.wid, angle: 0, x: 0, y: 0 })
    petals[selectedPetal] = { ...petals[selectedPetal], ...changes }
    editShape(selected, { petals })
  }
  const copyCode = async () => {
    const code = `const SHAPES = ${JSON.stringify(shapes, null, 2)}`
    await navigator.clipboard.writeText(code)
    setConfigCopied(true)
    window.setTimeout(() => setConfigCopied(false), 2000)
  }
  const startEditorDrag = (event) => {
    if (event.button !== 0 || event.target.closest('button')) return
    event.preventDefault()
    const scale = event.currentTarget.closest('.stage').getBoundingClientRect().width / 1440
    const x = event.clientX
    const y = event.clientY
    const initial = editorPosition
    const move = (e) => {
      const next = { left: initial.left + (e.clientX - x) / scale, top: initial.top + (e.clientY - y) / scale }
      setEditorPosition(next)
      localStorage.setItem('home-editor-position', JSON.stringify(next))
    }
    const done = () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', done)
    }
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', done)
  }

  return (
    <Stage overlay={<Footer />}>
      {shapes.map((s, i) => (
        <div
          key={i}
          className={`shape-drag-target${selected === i ? ' is-selected' : ''}`}
          onPointerDown={(event) => startDrag(event, i)}
          onClick={() => setSelected(i)}
          title={`${s.type === 'circle' ? 'Círculo' : 'Flor'} ${i + 1}: arrastrá para mover`}
        >
          <Shape s={s} />
        </div>
      ))}
      <aside className={`shape-editor${editorMinimized ? ' is-minimized' : ''}`} style={{ left: editorPosition.left, top: editorPosition.top }} onPointerDown={(e) => e.stopPropagation()}>
        <div className="shape-editor-header" onPointerDown={startEditorDrag}>
          <strong>Editor de formas</strong>
          <button type="button" aria-label={editorMinimized ? 'Expandir editor' : 'Minimizar editor'} onClick={() => setEditorMinimized((value) => !value)}>{editorMinimized ? '+' : '−'}</button>
        </div>
        {!editorMinimized && <div className="shape-editor-content">
        <label>Elemento
          <select value={selected} onChange={(e) => { setSelected(Number(e.target.value)); setSelectedPetal(0) }}>
            {shapes.map((s, i) => <option value={i} key={i}>{s.type === 'circle' ? 'Círculo' : 'Flor'} {i + 1}</option>)}
          </select>
        </label>
        <div className="editor-grid">
          <label>X <input type="number" value={Math.round(active.type === 'circle' ? active.left + active.size / 2 : active.left)} onChange={(e) => editShape(selected, { left: Number(e.target.value) - (active.type === 'circle' ? active.size / 2 : 0) })} /></label>
          <label>Y <input type="number" value={Math.round(active.type === 'circle' ? active.top + active.size / 2 : active.top)} onChange={(e) => editShape(selected, { top: Number(e.target.value) - (active.type === 'circle' ? active.size / 2 : 0) })} /></label>
        </div>
        {active.type === 'circle' ? (
          <label>Tamaño <input type="number" min="1" value={active.size} onChange={(e) => editShape(selected, { size: Number(e.target.value) })} /></label>
        ) : (
          <>
            <label>Pétalo
              <select value={selectedPetal} onChange={(e) => setSelectedPetal(Number(e.target.value))}>
                {[0, 1, 2, 3, 4].map((i) => <option value={i} key={i}>Pétalo {i + 1}</option>)}
              </select>
            </label>
            <div className="editor-grid">
              <label>Largo <input type="number" min="1" value={petal.len} onChange={(e) => editPetal({ len: Number(e.target.value) })} /></label>
              <label>Ancho <input type="number" min="1" value={petal.wid} onChange={(e) => editPetal({ wid: Number(e.target.value) })} /></label>
              <label>Giro <input type="number" value={active.rot + selectedPetal * 72 + petal.angle} onChange={(e) => editPetal({ angle: Number(e.target.value) - active.rot - selectedPetal * 72 })} /></label>
              <label>Desplaz. X <input type="number" value={petal.x} onChange={(e) => editPetal({ x: Number(e.target.value) })} /></label>
              <label>Desplaz. Y <input type="number" value={petal.y} onChange={(e) => editPetal({ y: Number(e.target.value) })} /></label>
            </div>
          </>
        )}
        <div className="editor-grid">
          <label>Color <input type="color" value={hexColor} onChange={(e) => editShape(selected, { color: e.target.value.match(/[\da-f]{2}/gi).map((v) => parseInt(v, 16)).join(',') })} /></label>
          <label>Opacidad <input type="number" min="0" max="1" step="0.01" value={active.alpha} onChange={(e) => editShape(selected, { alpha: Number(e.target.value) })} /></label>
        </div>
        <button type="button" onClick={() => { localStorage.removeItem('home-shapes-v2'); setShapes(SHAPES); setSelected(0) }}>Restablecer diseño</button>
        <button type="button" onClick={copyCode}>{configCopied ? '¡Código copiado!' : 'Copiar diseño al código'}</button>
        </div>}
      </aside>
    </Stage>
  )
}
