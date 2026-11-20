import { useEffect, useRef, useState } from 'react'
import Ventana from './Ventana.jsx'
import Avatar from './Avatar.jsx'
import { useMedidas } from '../useMedidas.js'
import { buscabugs as medida, estilo } from '../medidas.js'
import { NIVELES, TIEMPO, celdaLibre } from '../buscabugs.js'
import './buscabugs.css'

const leerRecord = (id) => {
  try { return Number(localStorage.getItem(`atrapabugs-record-${id}`)) || null } catch { return null }
}
const guardarRecord = (id, puntos) => {
  try { localStorage.setItem(`atrapabugs-record-${id}`, String(puntos)) } catch { /* sin guardar */ }
}

const tres = (n) => String(Math.max(0, Math.min(n, 999))).padStart(3, '0')

// Flor de pixel art (la que NO hay que tocar)
const FLOR = ['..X..', '.XXX.', 'XXYXX', '.XXX.', '..X..']
function Flor({ tamano }) {
  return (
    <svg width={tamano} height={tamano} viewBox="0 0 5 5" shapeRendering="crispEdges" aria-label="flor">
      {FLOR.flatMap((fila, y) => [...fila].map((l, x) => l !== '.' && (
        <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill={l === 'Y' ? '#F9D55B' : '#E0609A'} />
      )))}
    </svg>
  )
}

function Bug({ tamano }) {
  return <img src="/icons/buscabugs.svg" alt="bug" draggable="false" style={{ width: tamano, imageRendering: 'pixelated' }} />
}

// Cara de la patinadora: solo la cabeza del avatar
function Cara({ ancho = 46 }) {
  return (
    <div style={{ width: ancho, height: ancho * 0.66, overflow: 'hidden' }}>
      <div style={{ width: ancho, height: ancho }}><Avatar /></div>
    </div>
  )
}

// Un celda del tablero o de la explicación
function CeldaChica({ children, bug, abierta }) {
  return (
    <span className={`bb-celda ${abierta ? 'abierta' : 'cerrada'}${bug ? ' bug' : ''}`} style={{ width: 36, height: 36, fontSize: 18, flex: 'none', cursor: 'default' }}>
      {children}
    </span>
  )
}

const boton = (activo) => (activo
  ? { background: '#F4ECDD', color: estilo.tinta, border: `2px solid ${estilo.tinta}` }
  : { background: '#F4ECDD', color: estilo.tinta, border: 0, boxShadow: '2px 2px 0 #fff inset, -3px -3px 0 #B7A88F inset' })

const botonCartel = (principal) => ({
  height: 36, padding: '0 22px', cursor: 'pointer', fontFamily: estilo.fuenteTitulo, fontWeight: 700, fontSize: 15,
  ...(principal
    ? { background: '#E0609A', color: '#fff', border: `2px solid ${estilo.tinta}` }
    : { background: '#F4ECDD', color: estilo.tinta, border: 0, boxShadow: '2px 2px 0 #fff inset, -3px -3px 0 #B7A88F inset' }),
})

// Cartel de "perdiste" / "ganaste"
function Cartel({ gane, titulo, texto, onCerrar, onPrincipal, onSecundario, textoPrincipal, textoSecundario, z, onEnfocar }) {
  const [ventana] = useState(() => ({ x: Math.round((1440 - medida.cartel.ancho) / 2), y: Math.round((900 - medida.cartel.alto) / 2), ...medida.cartel }))
  return (
    <Ventana
      nombre="bugs-cartel"
      titulo={gane ? 'Buscabugs - ganaste' : 'Buscabugs - perdiste'}
      icono="/icons/buscabugs.svg"
      colores={gane ? { barraA: '#86DCD2', barraB: '#F9D55B', sombra: '#1E3AB0' } : { barraA: '#2A1F33', barraB: '#D9609A', sombra: '#E0568F' }}
      medidas={ventana}
      onClose={onCerrar}
      onMinimize={onCerrar}
      z={z + 100}
      onEnfocar={onEnfocar}
      sinMaximizar
    >
      <div style={{ display: 'flex', flexDirection: 'column', height: '100%', padding: '24px 26px 22px', fontFamily: estilo.fuenteTitulo, color: estilo.tinta }}>
        <div style={{ display: 'flex', gap: 30 }}>
          <div style={{ flex: 'none', width: 56, paddingTop: 6 }}>{gane ? <Cara ancho={56} /> : <Bug tamano={56} />}</div>
          <div>
            <h2 style={{ fontSize: 26, marginBottom: 8 }}>{titulo}</h2>
            <p style={{ fontSize: 16, lineHeight: 1.4 }}>{texto}</p>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 16, marginTop: 'auto', paddingLeft: 86 }}>
          <button type="button" style={botonCartel(true)} onClick={onPrincipal}>{textoPrincipal}</button>
          <button type="button" style={botonCartel(false)} onClick={onSecundario}>{textoSecundario}</button>
        </div>
      </div>
    </Ventana>
  )
}

// Ventana "Buscabugs.exe": atrapá los bugs antes de que se escapen
export default function BuscaBugs({ onClose, onMinimize, z, onEnfocar }) {
  useMedidas()
  const [nivelId, setNivelId] = useState('medio')
  const nivel = NIVELES.find((n) => n.id === nivelId)
  const [estado, setEstado] = useState('esperando') // esperando | jugando | ganado | perdido
  const [vivos, setVivos] = useState({}) // celda -> { tipo: 'bug' | 'flor', id }
  const [puntos, setPuntos] = useState(0)
  const [segundos, setSegundos] = useState(TIEMPO)
  const [cartel, setCartel] = useState(false)
  const [nuevoRecord, setNuevoRecord] = useState(false)
  const [records, setRecords] = useState(() => Object.fromEntries(NIVELES.map((n) => [n.id, leerRecord(n.id)])))
  const vivosRef = useRef({}) // copia de vivos para leerla dentro de los temporizadores
  const contador = useRef(0)
  vivosRef.current = vivos

  // Mientras se juega: cuenta regresiva y aparición de bugs / flores
  useEffect(() => {
    if (estado !== 'jugando') return
    const reloj = setInterval(() => setSegundos((s) => s - 1), 1000)
    const quitar = []
    const aparecer = setInterval(() => {
      const i = celdaLibre(vivosRef.current, nivel)
      if (i === null) return
      const id = ++contador.current
      const tipo = Math.random() < nivel.flores ? 'flor' : 'bug'
      setVivos((a) => ({ ...a, [i]: { tipo, id } }))
      // si nadie lo toca, se escapa solo
      quitar.push(setTimeout(() => setVivos((a) => {
        if (a[i]?.id !== id) return a
        const resto = { ...a }
        delete resto[i]
        return resto
      }), nivel.dura))
    }, nivel.cada)
    return () => { clearInterval(reloj); clearInterval(aparecer); quitar.forEach(clearTimeout) }
  }, [estado, nivel])

  // Se terminó el tiempo
  useEffect(() => {
    if (estado !== 'jugando' || segundos > 0) return
    setVivos({})
    const mejor = records[nivelId]
    if (puntos > 0 && (mejor == null || puntos > mejor)) {
      guardarRecord(nivelId, puntos)
      setRecords({ ...records, [nivelId]: puntos })
      setNuevoRecord(true)
    }
    setEstado(puntos >= nivel.meta ? 'ganado' : 'perdido')
    setCartel(true)
  }, [segundos, estado]) // eslint-disable-line react-hooks/exhaustive-deps

  // Empieza una partida nueva (con la carita o con los botones de dificultad)
  const empezar = (id = nivelId) => {
    setNivelId(id)
    setVivos({})
    setPuntos(0)
    setSegundos(TIEMPO)
    setNuevoRecord(false)
    setCartel(false)
    setEstado('jugando')
  }

  const tocar = (i) => {
    const cosa = vivos[i]
    if (estado !== 'jugando' || !cosa) return
    setPuntos((p) => (cosa.tipo === 'bug' ? p + 1 : Math.max(0, p - 1)))
    setVivos((a) => {
      const resto = { ...a }
      delete resto[i]
      return resto
    })
  }

  const lado = medida.tablero / nivel.columnas // tamaño de cada celda
  const siguiente = NIVELES[Math.min(NIVELES.indexOf(nivel) + 1, NIVELES.length - 1)]
  const frase = puntos >= nivel.meta * 0.7 ? '¡Estuviste muy cerca!' : '¡La próxima sale!'

  const led = (color) => ({
    display: 'flex', alignItems: 'center', justifyContent: 'center', width: 92, height: 38,
    background: '#2A2035', color, fontFamily: "'VT323', monospace", fontSize: 44, letterSpacing: 3,
  })

  return (
    <>
      <Ventana
        nombre="bugs"
        titulo="Buscabugs.exe - encontrá los bugs"
        icono="/icons/buscabugs.svg"
        menu={['Juego', 'Dificultad', 'Ayuda']}
        colores={{ barraA: '#E0609A', barraB: '#2B3FA8', sombra: '#86DCD2' }}
        medidas={medida.ventana}
        onClose={onClose}
        onMinimize={onMinimize}
        z={z}
        onEnfocar={onEnfocar}
      >
        <div style={{ display: 'grid', gridTemplateColumns: '372px 1fr', columnGap: 14, height: '100%', padding: '16px 18px 0', fontFamily: estilo.fuenteTitulo, color: estilo.tinta }}>
          {/* Izquierda: puntos, tiempo y tablero */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 56, padding: '0 10px', border: '2px solid #B7A88F' }}>
              <span style={led('#E0609A')} title="Bugs atrapados">{tres(puntos)}</span>
              <button
                type="button"
                aria-label="Empezar"
                onClick={() => empezar()}
                style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: 50, height: 44, cursor: 'pointer', ...boton(false) }}
              ><Cara /></button>
              <span style={led('#F9D55B')} title="Segundos que quedan">{tres(segundos)}</span>
            </div>

            <div style={{ marginTop: 13, padding: 10, border: '2px solid #B7A88F' }}>
              <div style={{ position: 'relative', display: 'grid', gridTemplateColumns: `repeat(${nivel.columnas}, ${lado}px)`, gridAutoRows: lado, width: medida.tablero }}>
                {Array.from({ length: nivel.columnas * nivel.filas }, (_, i) => {
                  const cosa = vivos[i]
                  return (
                    <button
                      key={i}
                      type="button"
                      className={`bb-celda ${cosa?.tipo === 'bug' ? 'abierta bug' : 'cerrada'}`}
                      style={{ cursor: cosa ? 'pointer' : 'default' }}
                      onPointerDown={() => tocar(i)}
                      aria-label={`celda ${i + 1}`}
                    >
                      {cosa?.tipo === 'bug' && <Bug tamano={lado * 0.7} />}
                      {cosa?.tipo === 'flor' && <Flor tamano={lado * 0.5} />}
                    </button>
                  )
                })}
                {estado === 'esperando' && (
                  <p style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 30, textAlign: 'center', background: 'rgba(244, 236, 221, 0.85)', fontSize: 18, lineHeight: 1.4 }}>
                    Tocá la carita para empezar
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Derecha: cómo se juega, dificultad y récord */}
          <div>
            <div style={{ padding: 16, border: '2px solid #B7A88F' }}>
              <h2 style={{ fontSize: 17, textTransform: 'uppercase' }}>¿Cómo se juega?</h2>
              <p style={{ margin: '8px 0 12px', color: '#E0609A', fontSize: 15, lineHeight: 1.35 }}>Los bugs se escapan rápido. Atrapá {nivel.meta} en {TIEMPO} segundos.</p>
              {[
                [<CeldaChica key="a"><Cara ancho={30} /></CeldaChica>, '1. Tocá la carita para empezar.'],
                [<CeldaChica key="b" abierta bug><Bug tamano={30} /></CeldaChica>, '2. Tocá cada bug que aparezca antes de que se escape.'],
                [<CeldaChica key="c"><Flor tamano={22} /></CeldaChica>, '3. Las flores no se tocan: te restan un punto.'],
                [<CeldaChica key="d" abierta><span style={{ color: '#2B3FA8' }}>{nivel.meta}</span></CeldaChica>, `4. Si llegás a ${nivel.meta} bugs, ganás.`],
              ].map(([icono, texto]) => (
                <div key={texto} style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 10, fontSize: 15, lineHeight: 1.35 }}>
                  {icono}<span>{texto}</span>
                </div>
              ))}
              <p style={{ marginTop: 6, padding: '6px 10px', background: '#F9D55B', border: `2px solid ${estilo.tinta}`, fontSize: 15 }}>
                Ganás si atrapás {nivel.meta} bugs antes de que termine el tiempo.
              </p>
            </div>

            <p style={{ margin: '14px 0 8px', fontSize: 15, fontWeight: 700 }}>Dificultad</p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
              {NIVELES.map((n) => (
                <button
                  key={n.id}
                  type="button"
                  onClick={() => empezar(n.id)}
                  style={{ height: 32, fontFamily: estilo.fuenteTitulo, fontWeight: 700, fontSize: 14, cursor: 'pointer', ...boton(n.id === nivelId) }}
                >{n.nombre}</button>
              ))}
            </div>
            <p style={{ marginTop: 14, color: '#8A7D6B', fontFamily: "'VT323', monospace", fontSize: 21 }}>
              récord: {records[nivelId] ? `${records[nivelId]} bugs` : '--'} en {nivel.nombre}
            </p>
          </div>
        </div>
      </Ventana>

      {cartel && estado === 'perdido' && (
        <Cartel
          gane={false}
          titulo="¡Se escaparon!"
          texto={`Atrapaste ${puntos} de ${nivel.meta} bugs. ${frase}`}
          textoPrincipal="Reintentar" onPrincipal={() => empezar()}
          textoSecundario="Cerrar" onSecundario={() => setCartel(false)}
          onCerrar={() => setCartel(false)} z={z} onEnfocar={onEnfocar}
        />
      )}
      {cartel && estado === 'ganado' && (
        <Cartel
          gane
          titulo="¡Los atrapaste!"
          texto={`Atrapaste ${puntos} bugs en ${TIEMPO} segundos.${nuevoRecord ? ' ¡Nuevo récord!' : ''}`}
          textoPrincipal="Jugar de nuevo" onPrincipal={() => empezar()}
          textoSecundario="Subir dificultad" onSecundario={() => empezar(siguiente.id)}
          onCerrar={() => setCartel(false)} z={z} onEnfocar={onEnfocar}
        />
      )}
    </>
  )
}
