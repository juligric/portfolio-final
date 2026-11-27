import { useEffect, useState } from 'react'
import { modalCartuchera as m } from '../medidas.js'
import { useCierre } from './useCierre.js'
import './fotos.css' // el fondo oscuro es el mismo que el de las fotos
import './cartuchera.css'

// Cada lápiz es una herramienta.
// color = el lápiz · nota = el color de la nota · texto = color de la letra del lápiz
// largo = cuánto mide el lápiz · icono = letra del cuadradito y su color de fondo
const LAPICES = [
  { nombre: 'Procreate', color: '#f4b9c9', nota: '#f2b7c7', texto: '#151515', largo: 412, icono: ['✎', '#1b1b1b'], desc: 'Dibujo todo acá: bocetos, ilustraciones y mis propios stickers.' },
  { nombre: 'Figma', color: '#c7b5f3', nota: '#c8b7f6', texto: '#151515', largo: 382, icono: ['F', '#1b1b1b'], desc: 'Donde diseño apps, como la de LAIKA.' },
  { nombre: 'Canva', color: '#8fdcdc', nota: '#8fdbe1', texto: '#151515', largo: 355, icono: ['C', '#2a7fd8'], desc: 'Para piezas rápidas y para redes.' },
  { nombre: 'Blender', color: '#f4a257', nota: '#f4a35b', texto: '#151515', largo: 388, icono: ['B', '#e87d0d'], desc: 'Mi lugar para el 3D: el llavero de LAIKA y el mundo de Virtual Tenis.' },
  { nombre: 'Tinkercad', color: '#9cc8ea', nota: '#a6cfef', texto: '#151515', largo: 358, icono: ['T', '#e0442f'], desc: 'Donde empecé con el 3D: piezas simples y prototipos rápidos para imprimir.' },
  { nombre: 'GitHub', color: '#2a2a2a', nota: '#d6d6d6', texto: '#fff', largo: 392, icono: ['G', '#2a2a2a'], desc: 'Donde guardo cada versión de mis proyectos (este portfolio también) y trabajo en equipo sin pisarnos.' },
  { nombre: 'VS Code', color: '#3a8ee6', nota: '#3a8ee6', texto: '#fff', largo: 362, icono: ['<>', '#1f6fc4'], desc: 'Donde programo.' },
  { nombre: 'HTML', color: '#e8623a', nota: '#e8683c', texto: '#fff', largo: 396, icono: ['5', '#e8562a'], desc: 'Con HTML, CSS y JavaScript hice la web de Rooty.' },
  { nombre: 'CSS', color: '#2f6fd6', nota: '#2f6fd6', texto: '#fff', largo: 366, icono: ['3', '#2f6fd6'], desc: 'Para que lo que programo se vea como lo diseñé.' },
  { nombre: 'JavaScript', color: '#f2d23c', nota: '#f4d64a', texto: '#151515', largo: 400, icono: ['JS', '#e6c41f'], desc: 'Lo que hace que las cosas se muevan. Este escritorio está hecho con JavaScript.' },
  { nombre: 'Python', color: '#3f6fae', nota: '#7fa6d8', texto: '#ffd84a', largo: 370, icono: ['Py', '#3f6fae'], desc: 'Con Python aprendí la lógica de programar: mis primeros programas.' },
  { nombre: 'CapCut', color: '#f1efe8', nota: '#eeece4', texto: '#151515', largo: 404, icono: ['✂', '#1b1b1b'], desc: 'Edito los videos con los que cuento mis proyectos en redes.' },
  { nombre: 'Notion', color: '#ffffff', nota: '#f7f7f2', texto: '#151515', largo: 374, icono: ['N', '#1b1b1b'], desc: 'Donde organizo todo: tareas del equipo, ideas sueltas y listas infinitas.' },
  { nombre: 'Claude', color: '#e07b5f', nota: '#e8876b', texto: '#151515', largo: 408, icono: ['✳', '#d0603f'], desc: 'Para destrabarme cuando algo no sale y aprender cosas nuevas más rápido.' },
  { nombre: 'FigJam', color: '#b48af0', nota: '#bf9bf4', texto: '#151515', largo: 378, icono: ['J', '#7b3fd6'], desc: 'Para las lluvias de ideas con el equipo: post-its, flechas y caos ordenado.' },
  { nombre: 'Vercel', color: '#1e1e1e', nota: '#cfcfcf', texto: '#fff', largo: 410, icono: ['▲', '#000'], desc: 'Donde publico mis webs para que cualquiera las vea con un link.' },
]

// Pantalla de la cartuchera: una lata abierta. Tocar un lápiz cambia la nota de la tapa.
export default function Cartuchera({ onCerrar }) {
  const { cerrando, cerrar } = useCierre(onCerrar)
  const [elegido, setElegido] = useState(0)
  const l = LAPICES[elegido]

  // Esc cierra · flechas arriba / abajo cambian de lápiz
  useEffect(() => {
    const teclear = (e) => {
      if (e.key === 'Escape') cerrar()
      if (e.key === 'ArrowDown') setElegido((i) => Math.min(LAPICES.length - 1, i + 1))
      if (e.key === 'ArrowUp') setElegido((i) => Math.max(0, i - 1))
    }
    window.addEventListener('keydown', teclear)
    return () => window.removeEventListener('keydown', teclear)
  }, [cerrando])

  return (
    <div className={`fotos-fondo${cerrando ? ' cerrando' : ''}`} onClick={() => cerrar()}>
      <div className="lata" style={{ left: m.x, top: m.tapa.y, width: m.ancho }} onClick={(e) => e.stopPropagation()}>
        {/* La tapa, con la nota adentro */}
        <div className="lata-tapa" style={{ height: m.tapa.alto }}>
          <div className="nota-herramienta" key={elegido} style={{ left: m.nota.x, top: m.nota.y, width: m.nota.ancho, background: l.nota }}>
            <span className="nota-cinta" />
            <p className="nota-etiqueta">Mis herramientas · {l.nombre}</p>
            <p className="nota-herramienta-texto">{l.desc}</p>
            <p className="nota-herramienta-pista">tocá un lápiz ↓</p>
          </div>
        </div>

        <div className="lata-bisagras" style={{ height: m.bandeja.y - m.tapa.y - m.tapa.alto }}>
          <span /><span />
        </div>

        {/* La bandeja con los lápices */}
        <div className="lata-bandeja" style={{ height: m.bandeja.alto }}>
          <ul className="lapices" style={{ left: m.lapiz.x }}>
            {LAPICES.map((p, i) => (
              <li key={p.nombre} style={{ height: m.lapiz.alto }}>
                <button
                  type="button"
                  className={`lapiz${i === elegido ? ' elegido' : ''}`}
                  aria-pressed={i === elegido}
                  style={{ width: p.largo, '--color': p.color, '--texto': p.texto, transform: i === elegido ? `translateX(${m.lapiz.corrido}px)` : undefined }}
                  onClick={() => setElegido(i)}
                >
                  <span className="lapiz-cuerpo">
                    <span className="lapiz-icono" style={{ background: p.icono[1] }}>{p.icono[0]}</span>
                    <span className="lapiz-nombre">{p.nombre}</span>
                    <span className="lapiz-rayitas" />
                  </span>
                  <span className="lapiz-punta" />
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
