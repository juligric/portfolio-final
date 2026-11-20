import { useEffect, useState } from 'react'
import { escenario, objetos, decoracion } from './medidas.js'
import Tarjeta from './components/Tarjeta.jsx'
import Objeto from './components/Objeto.jsx'
import Fotos from './components/Fotos.jsx'
import Referencia from './dev/Referencia.jsx' // DEV: borrar antes del merge
import './escritorio.css'

// Se achica o agranda el escenario para que entre en la ventana
function useEscala() {
  const calcular = () => Math.min(window.innerWidth / escenario.ancho, window.innerHeight / escenario.alto)
  const [escala, setEscala] = useState(calcular)
  useEffect(() => {
    const cambiar = () => setEscala(calcular())
    window.addEventListener('resize', cambiar)
    return () => window.removeEventListener('resize', cambiar)
  }, [])
  return escala
}

export default function App() {
  const escala = useEscala()
  const [abierto, setAbierto] = useState(null) // qué pantalla está abierta (null = el escritorio)
  const abrir = (id) => (id === 'fotos' ? setAbierto('fotos') : console.log('tocaste:', id)) // las demás pantallas se arman en sus ramas
  return (
    <main className="pantalla">
      <div
        className="escenario tablero"
        style={{ width: escenario.ancho, height: escenario.alto, transform: `translate(-50%, -50%) scale(${escala})` }}
      >
        <Tarjeta />
        {decoracion.map((d) => (
          <img key={d.id} className="decoracion" src={d.imagen} alt="" draggable="false" style={{ left: d.x, top: d.y, width: d.ancho, height: d.alto }} />
        ))}
        {objetos.map((o) => <Objeto key={o.id} o={o} onAbrir={abrir} />)}
        {abierto === 'fotos' && <Fotos onCerrar={() => setAbierto(null)} />}
        {import.meta.env.DEV && <Referencia pantalla={abierto === 'fotos' ? 'fotos' : 'escritorio'} />}
      </div>
    </main>
  )
}
