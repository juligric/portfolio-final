import Ventana from './Ventana.jsx'
import { useMedidas } from '../useMedidas.js'
import { titulos as medida, estilo } from '../medidas.js'
import './titulos.css'

// Dibujos en pixel art: cada letra es un color, el punto es vacío
const COLORES = { K: '#2A1F33', W: '#FFFFFF', T: '#9BD9D2', B: '#2B3FA8', P: '#E0609A', Y: '#F9D55B' }
const GLOBO = [
  '...KKKKKK...',
  '.KKTTBBTTKK.',
  '.KTTBBBTTTK.',
  'KTTTBBTTBBTK',
  'KTBBBTTTBBTK',
  'KTBBBBTTTTTK',
  'KTTBBBTTTTTK',
  'KTTTBBTTBBTK',
  '.KTTTTTTBBK.',
  '.KKTTTTTTKK.',
  '...KKKKKK...',
]
const CERTIFICADO = [
  'KKKKKKKKKKKK',
  'KWWWWWWWWWWK',
  'KWBBBBBBBWWK',
  'KWWWWWWWWWWK',
  'KWBBBBBWWWWK',
  'KWWWWWWPPWWK',
  'KWWWWWPPYPWK',
  'KWWWWWPPPPWK',
  'KWWWWWWPPWWK',
  'KKKKKKKKKKKK',
]

function Dibujo({ filas }) {
  const c = 5
  return (
    <svg width={filas[0].length * c} height={filas.length * c} shapeRendering="crispEdges" aria-hidden="true">
      {filas.flatMap((fila, y) => [...fila].map((letra, x) => letra !== '.' && (
        <rect key={`${x}-${y}`} x={x * c} y={y * c} width={c} height={c} fill={COLORES[letra]} />
      )))}
    </svg>
  )
}

const Imagen = (src, ancho) => <img src={src} alt="" draggable="false" style={{ width: ancho, imageRendering: 'pixelated' }} />

// Cada título: color de la tarjeta, ícono, nombre, detalle y etiqueta
const TITULOS = [
  { color: '#F9D55B', icono: Imagen('/icons/documento-naranja.svg', 50), titulo: 'Secundario · ORT Argentina',
    detalle: 'Orientación TIC (Tecnologías de la Información y la Comunicación). Egresada 2026.',
    etiqueta: '2026', etiquetaFondo: '#F9D55B' },
  { color: '#E0609A', icono: Imagen('/avatares/madrija.svg', 60), titulo: 'Educadora no formal (Madrija)',
    detalle: 'Título de Betel en educación no formal y liderazgo. Planifica y coordina actividades para grupos.',
    etiqueta: 'liderazgo', etiquetaFondo: '#E0609A', etiquetaColor: '#fff' },
  { color: '#F28F43', icono: <Dibujo filas={GLOBO} />, titulo: 'Modelo de ONU',
    detalle: 'Destacada por su desempeño en un modelo interno de las Naciones Unidas.',
    etiqueta: 'destacada', etiquetaFondo: '#F28F43' },
  { color: '#2B3FA8', icono: <Dibujo filas={CERTIFICADO} />, titulo: 'Inglés · Certificado B2',
    detalle: 'Certificado de nivel B2 de inglés.',
    etiqueta: 'inglés', etiquetaFondo: '#2B3FA8', etiquetaColor: '#fff' },
  { color: '#9BD9D2', icono: Imagen('/icons/buscabugs.svg', 52), titulo: 'Olimpíadas de Biología',
    detalle: '2025 · Equipo Nacional · Regionales',
    etiqueta: 'ciencia', etiquetaFondo: '#9BD9D2' },
]

// Ventana "C:\JULI\Títulos": una tarjeta por título
export default function Titulos({ onClose, onMinimize, z, onEnfocar }) {
  useMedidas()
  return (
    <Ventana
      nombre="titles"
      titulo="C:\JULI\Títulos"
      icono="/icons/titulos.svg"
      colores={{ barraA: '#F28F43', barraB: '#F9D55B', sombra: '#2B3FA8' }}
      medidas={medida.ventana}
      onClose={onClose}
      onMinimize={onMinimize}
      z={z}
      onEnfocar={onEnfocar}
      sinMaximizar // el botón de maximizar queda desactivado
    >
      <div style={{ display: 'flex', flexDirection: 'column', height: '100%', fontFamily: estilo.fuenteTitulo, color: estilo.tinta }}>
        {/* Lista de tarjetas (con scroll si no entran todas) */}
        <div className="titulos-lista" style={{ flex: 1, minHeight: 0, overflowY: 'auto', padding: '20px 24px 16px 30px', background: '#FBF6EC', border: '2px solid #B7A88F' }}>
          {TITULOS.map((t) => (
            <div
              key={t.titulo}
              style={{
                position: 'relative', display: 'grid', gridTemplateColumns: `${medida.columnaIcono}px 1fr`, alignItems: 'center',
                minHeight: medida.tarjetaAlto, marginBottom: medida.separacion, padding: '20px 130px 20px 0',
                background: '#fff', border: `2px solid ${estilo.tinta}`, boxShadow: `-7px 7px 0 ${t.color}`,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'center' }}>{t.icono}</div>
              <div>
                <h2 style={{ fontSize: medida.titulo.tamano, lineHeight: 1.25 }}>{t.titulo}</h2>
                <p style={{ marginTop: 8, color: '#8A7D6B', fontSize: medida.texto.tamano, lineHeight: 1.4 }}>{t.detalle}</p>
              </div>
              <span style={{
                position: 'absolute', top: 18, right: 18, padding: '5px 14px', border: `2px solid ${estilo.tinta}`,
                background: t.etiquetaFondo, color: t.etiquetaColor ?? estilo.tinta, fontSize: 13,
              }}>{t.etiqueta}</span>
            </div>
          ))}
        </div>

        {/* Barra de abajo */}
        <div style={{ marginTop: 4, padding: '4px 10px', border: '2px solid #B7A88F', fontSize: 14 }}>
          {TITULOS.length} títulos · 0 desafíos imposibles
        </div>
      </div>
    </Ventana>
  )
}
