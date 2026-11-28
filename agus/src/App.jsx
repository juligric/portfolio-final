import { useEffect, useState } from 'react'
import { escenario, objetos, decoracion } from './medidas.js'
import Tarjeta from './components/Tarjeta.jsx'
import Objeto from './components/Objeto.jsx'
import Fotos from './components/Fotos.jsx'
import Cuaderno from './components/Cuaderno.jsx'
import Pulsera from './components/Pulsera.jsx'
import Auriculares from './components/Auriculares.jsx'
import Billete from './components/Billete.jsx'
import Naranja from './components/Naranja.jsx'
import Llavero from './components/Llavero.jsx'
import Stickers from './components/Stickers.jsx'
import Cookie from './components/Cookie.jsx'
import Sobre from './components/Sobre.jsx'
import Maceta from './components/Maceta.jsx'
import Cartuchera from './components/Cartuchera.jsx'
import Cafe from './components/Cafe.jsx'
import Papel from './components/Papel.jsx'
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
  // Cada objeto abre su pantalla. Las que todavía no existen se arman en sus ramas.
  const PANTALLAS = ['fotos', 'cuaderno', 'pulsera', 'airpods', 'billete', 'naranja', 'llavero', 'pelota', 'stickers', 'cookie', 'sobre', 'maceta', 'cartuchera', 'cafe', 'papel']
  const abrir = (id) => (PANTALLAS.includes(id) ? setAbierto(id) : console.log('tocaste:', id))
  return (
    <main
      className="pantalla"
      style={{ '--e': escala, '--px': `calc(50% - ${(escenario.ancho / 2) * escala}px)`, '--py': `calc(50% - ${(escenario.alto / 2) * escala}px)` }}
    >
      <div
        className="escenario"
        style={{ width: escenario.ancho, height: escenario.alto, transform: `translate(-50%, -50%) scale(${escala})` }}
      >
        <Tarjeta />
        {decoracion.map((d) => (
          <img key={d.id} className="decoracion" src={d.imagen} alt="" draggable="false" style={{ left: d.x, top: d.y, width: d.ancho, height: d.alto }} />
        ))}
        {objetos.map((o) => <Objeto key={o.id} o={o} onAbrir={abrir} />)}
        {abierto === 'fotos' && <Fotos onCerrar={() => setAbierto(null)} />}
        {abierto === 'papel' && <Papel onCerrar={() => setAbierto(null)} />}
        {abierto === 'cafe' && <Cafe onCerrar={() => setAbierto(null)} />}
        {abierto === 'cartuchera' && <Cartuchera onCerrar={() => setAbierto(null)} />}
        {abierto === 'maceta' && <Maceta onCerrar={() => setAbierto(null)} />}
        {abierto === 'sobre' && <Sobre onCerrar={() => setAbierto(null)} />}
        {abierto === 'cookie' && <Cookie onCerrar={() => setAbierto(null)} />}
        {abierto === 'stickers' && <Stickers onCerrar={() => setAbierto(null)} />}
        {abierto === 'llavero' && <Llavero onCerrar={() => setAbierto(null)} />}
        {abierto === 'pelota' && <Llavero tema="tenis" onCerrar={() => setAbierto(null)} />}
        {abierto === 'naranja' && <Naranja onCerrar={() => setAbierto(null)} />}
        {abierto === 'billete' && <Billete onCerrar={() => setAbierto(null)} />}
        {abierto === 'airpods' && <Auriculares onCerrar={() => setAbierto(null)} />}
        {abierto === 'pulsera' && <Pulsera onCerrar={() => setAbierto(null)} />}
        {abierto === 'cuaderno' && <Cuaderno onCerrar={() => setAbierto(null)} onIrA={(id) => { setAbierto(null); abrir(id) }} />}
      </div>
    </main>
  )
}
