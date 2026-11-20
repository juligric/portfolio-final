import { useState } from 'react'
import Stage from './Stage.jsx'
import Footer from './Footer.jsx'
import DesktopIcons from './DesktopIcons.jsx'
import WelcomeWindow from './WelcomeWindow.jsx'
import SobreMi from './SobreMi.jsx'
import Fotos from './Fotos.jsx'
import Terminal from './Terminal.jsx'
import Proyectos from './Proyectos.jsx'
import PanelControl from './PanelControl.jsx'
import Photobooth from './Photobooth.jsx'
import Hobbies from './Hobbies.jsx'
import PatinRun from './PatinRun.jsx'
import Contacto from './Contacto.jsx'
import BuscaBugs from './BuscaBugs.jsx'
import Cv from './Cv.jsx'
import Titulos from './Titulos.jsx'
import Proyecto from './Proyecto.jsx'
import { PROYECTOS } from '../proyectos.js'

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
  // abiertas: qué ventanas se ven ahora (minimizar = ocultar, la pestaña queda)
  const [abiertas, setAbiertas] = useState({ welcome: true })
  const [openTabs, setOpenTabs] = useState([{ id: 'welcome', title: 'Bienvenida' }])
  const [activeTab, setActiveTab] = useState('welcome')

  // orden = pila de ventanas: la última es la que está arriba
  const [orden, setOrden] = useState(['welcome'])
  const z = (id) => 40 + orden.indexOf(id)

  // Pasa la ventana arriba de todo y marca su pestaña como activa
  const traer = (id) => {
    setActiveTab(id)
    setOrden((current) => [...current.filter((x) => x !== id), id])
  }

  const activateTab = (id) => {
    if (!openTabs.some((tab) => tab.id === id)) return
    setAbiertas((current) => ({ ...current, welcome: id === 'welcome', [id]: true }))
    traer(id)
  }

  // Abrir desde el escritorio
  const openTab = ({ id, title }) => {
    setOpenTabs((current) => (current.some((tab) => tab.id === id) ? current : [...current, { id, title }]))
    setAbiertas((current) => ({ ...current, welcome: false, [id]: true }))
    traer(id)
    // "Sobre mí" abre Fotos 0.3 segundos después
    if (id === 'about') setTimeout(() => openTab({ id: 'fotos', title: 'Fotos' }), 300)
  }

  // Después de minimizar o cerrar, la activa es la que queda arriba
  const quedaArriba = (id) => orden.filter((x) => x !== id && abiertas[x]).at(-1) ?? null

  const minimizar = (id) => {
    setAbiertas((current) => ({ ...current, [id]: false }))
    setActiveTab(quedaArriba(id))
  }

  const cerrar = (id) => {
    setAbiertas((current) => ({ ...current, [id]: false }))
    setOpenTabs((current) => current.filter((tab) => tab.id !== id))
    setOrden((current) => current.filter((x) => x !== id))
    setActiveTab(quedaArriba(id))
  }

  // Props que necesita cada ventana
  const props = (id) => ({ onClose: () => cerrar(id), onMinimize: () => minimizar(id), z: z(id), onEnfocar: () => traer(id) })

  return (
    <Stage overlay={<>
      <Footer tabs={openTabs} activeTab={activeTab} onSelectTab={activateTab} />
    </>}>
      <DesktopIcons onOpen={openTab} />
      {SHAPES.map((shape, i) => <Shape key={i} s={shape} />)}
      {abiertas.welcome && <WelcomeWindow {...props('welcome')} />}
      {abiertas.about && <SobreMi {...props('about')} />}
      {abiertas.terminal && <Terminal {...props('terminal')} />}
      {abiertas.fotos && <Fotos {...props('fotos')} />}
      {abiertas.titles && <Titulos {...props('titles')} />}
      {abiertas.cv && <Cv {...props('cv')} />}
      {abiertas.bugs && <BuscaBugs {...props('bugs')} />}
      {abiertas.contact && <Contacto {...props('contact')} />}
      {abiertas.skate && <PatinRun {...props('skate')} />}
      {abiertas.hobbies && <Hobbies {...props('hobbies')} />}
      {abiertas.photo && <Photobooth {...props('photo')} />}
      {abiertas.control && <PanelControl {...props('control')} />}
      {abiertas.projects && <Proyectos {...props('projects')} onAbrir={(p) => openTab({ id: p.id, title: p.nombre })} />}
      {PROYECTOS.map((p) => abiertas[p.id] && <Proyecto key={p.id} proyecto={p} {...props(p.id)} />)}
    </Stage>
  )
}
