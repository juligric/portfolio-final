import { useEffect, useState } from 'react'
import { escenario, modalCuaderno as m } from '../medidas.js'
import Corazoncito from './Corazoncito.jsx'
import './fotos.css' // el fondo oscuro es el mismo que el de las fotos
import './cuaderno.css'

// Mapa del escritorio: cada línea lleva a un objeto (id de medidas.js)
const MAPA = [
  ['las llaves', 'LAIKA y Virtual Tenis', 'llavero'],
  ['la cookie', 'Cuquis', 'cookie'],
  ['la maceta', 'Rooty', 'maceta'],
  ['la naranja', 'mis etiquetas de fruta', 'naranja'],
  ['la plancha', 'mis stickers', 'stickers'],
  ['la lata', 'mis herramientas', 'cartuchera'],
  ['la pulsera', 'mis sábados', 'pulsera'],
  ['las fotos', 'yo', 'fotos'],
  ['el sobre', 'escribime', 'sobre'],
]

const TOTAL = 4

// Los corazoncitos pegados se guardan en el navegador de quien los dibuja
const leerPegados = () => {
  try { return JSON.parse(localStorage.getItem('corazoncitos')) ?? [] } catch { return [] }
}

// Cuaderno abierto con 4 páginas. Al final hay un juego: dibujar un corazoncito y pegarlo.
export default function Cuaderno({ onCerrar, onIrA }) {
  const [pagina, setPagina] = useState(0)
  const [pegados, setPegados] = useState(leerPegados)
  const [cerrando, setCerrando] = useState(false)
  const x = (escenario.ancho - m.ancho) / 2

  // Antes de irse, el cuaderno se "cierra" (animación) y recién después se avisa
  const cerrar = (despues = onCerrar) => {
    if (cerrando) return
    setCerrando(true)
    setTimeout(despues, 220)
  }

  const ir = (paso) => setPagina((p) => Math.min(TOTAL - 1, Math.max(0, p + paso)))

  // Esc cierra, flechas pasan de página
  useEffect(() => {
    const teclear = (e) => {
      if (e.target.tagName === 'INPUT') return
      if (e.key === 'Escape') cerrar()
      if (e.key === 'ArrowRight') ir(1)
      if (e.key === 'ArrowLeft') ir(-1)
    }
    window.addEventListener('keydown', teclear)
    return () => window.removeEventListener('keydown', teclear)
  }, [cerrando])

  const pegar = (corazon) => {
    const nuevos = [...pegados, { ...corazon, giro: Math.round(Math.random() * 16 - 8) }].slice(-24)
    setPegados(nuevos)
    try { localStorage.setItem('corazoncitos', JSON.stringify(nuevos)) } catch { /* sin guardar */ }
  }

  return (
    <div className={`fotos-fondo${cerrando ? ' cerrando' : ''}`} onClick={() => cerrar()}>
      <div className={`cuaderno${cerrando ? ' cerrando' : ''}`} style={{ left: x, top: m.y, width: m.ancho, height: m.alto }} onClick={(e) => e.stopPropagation()}>
        <div className="cuaderno-papeles" />
        <div className="cuaderno-tapa" />
        <div className="cuaderno-hojas" key={pagina} style={{ inset: m.margen }}>
          <section className="hoja hoja-izq">
            {pagina === 0 && <>
              <p className="etiqueta">1 · quién soy</p>
              <h2>Hola, soy Agus</h2>
              <p className="texto">Soy Agustina Romano. Soy curiosa: me meto en todo y aprendo haciendo. Diseño, modelo en 3D, programo y los sábados invento mundos para chicos.</p>
              <p className="texto">[CONTÁ ACÁ: algo tuyo que no entra en un CV]</p>
            </>}
            {pagina === 1 && <>
              <p className="etiqueta">2 · mapa de mi escritorio</p>
              <h2>¿Dónde está cada cosa?</h2>
              <ul className="mapa">
                {MAPA.map(([cosa, lleva, id]) => (
                  <li key={id}><button type="button" onClick={() => cerrar(() => onIrA(id))}>{cosa} → {lleva}</button></li>
                ))}
              </ul>
            </>}
            {pagina === 2 && <>
              <p className="etiqueta">3 · lo que estudié</p>
              <h2>Mis títulos</h2>
              <p className="texto lista">· Secundario: [NOMBRE DEL TÍTULO], 2026</p>
              <p className="texto lista">· Educadora no formal: [NOMBRE DEL TÍTULO]</p>
              <p className="texto lista">· Inglés: Cambridge, hasta C1</p>
              <p className="texto lista">· Español: nativo, soy de Argentina</p>
            </>}
            {pagina === 3 && <>
              <p className="etiqueta">4 · libro de corazoncitos</p>
              <h2>Dejame uno</h2>
              <p className="texto">De chica dibujaba este corazoncito con patitas en todos lados. Me encantaría que me dejes uno: seguí la línea punteada y poné tu nombre.</p>
              <div className="pegados">
                {pegados.map((p, i) => (
                  <figure key={i} style={{ transform: `rotate(${p.giro}deg)` }}>
                    <img src={p.img} alt={`corazoncito de ${p.nombre}`} />
                    <figcaption>{p.nombre}</figcaption>
                  </figure>
                ))}
              </div>
            </>}
          </section>

          <section className="hoja hoja-der">
            {pagina === 0 && <>
              <div className="cuaderno-polaroid">
                <div className="cuaderno-polaroid-foto">[TU FOTO]</div>
                <span className="sticker-agus">Agustina</span>
              </div>
              <button type="button" className="pasa-pagina" onClick={() => ir(1)}>pasá la página →</button>
            </>}
            {pagina === 1 && <>
              <p className="texto">Tocá una línea y te llevo a esa cosa de mi escritorio.</p>
              <p className="texto">Pista: hay 6 corazoncitos escondidos, en la mesa y adentro de las cosas.</p>
            </>}
            {pagina === 2 && <>
              <div className="nota nota-azul"><small>Cambridge English</small><strong>C1 Advanced</strong><small>[AÑO]</small></div>
              <div className="nota nota-rosa"><small>Educación no formal</small><strong>[NOMBRE DEL TÍTULO]</strong></div>
            </>}
            {pagina === 3 && <Corazoncito onPegar={pegar} />}
          </section>
        </div>
      </div>

      <div className="cuaderno-nav" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="boton-nav" disabled={pagina === 0} onClick={() => ir(-1)}>← anterior</button>
        <span>{pagina + 1} / {TOTAL}</span>
        <button type="button" className="boton-nav" disabled={pagina === TOTAL - 1} onClick={() => ir(1)}>siguiente →</button>
      </div>

    </div>
  )
}
