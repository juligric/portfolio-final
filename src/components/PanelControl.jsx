import Ventana from './Ventana.jsx'
import { useMedidas } from '../useMedidas.js'
import { panelControl as medida, estilo } from '../medidas.js'

// Cada programa: sigla, color del cuadrado, color de la sigla, para qué lo usa y nivel (de 6)
const PROGRAMAS = [
  { sigla: 'Nx', nombre: 'Next.js', uso: 'webs y apps', nivel: 5, color: '#2A1F33', letra: '#fff' },
  { sigla: 'Py', nombre: 'Python', uso: 'IA, visión y scripts', nivel: 6, color: '#2B3FA8', letra: '#fff' },
  { sigla: 'Ov', nombre: 'OpenCV', uso: 'filtros y cámara', nivel: 5, color: '#E0609A', letra: '#fff' },
  { sigla: 'Mp', nombre: 'MediaPipe', uso: 'manos y gestos', nivel: 6, color: '#F28F43', letra: '#fff' },
  { sigla: 'Yo', nombre: 'YOLOv8', uso: 'detectar personas', nivel: 5, color: '#9BD9D2', letra: '#2A1F33' },
  { sigla: 'U', nombre: 'Unity', uso: 'juegos y VR', nivel: 4, color: '#2A1F33', letra: '#fff' },
  { sigla: 'Bl', nombre: 'Blender', uso: 'modelado 3D', nivel: 3, color: '#F28F43', letra: '#fff' },
  { sigla: 'Fg', nombre: 'Figma', uso: 'diseño de interfaces', nivel: 4, color: '#E0609A', letra: '#fff' },
  { sigla: 'CI', nombre: 'Actions + Vercel', uso: 'CI/CD', nivel: 4, color: '#2B3FA8', letra: '#fff' },
  { sigla: '86', nombre: 'Assembler 8086', uso: 'paciencia nivel experto', nivel: 3, color: '#F9D55B', letra: '#2A1F33' },
]

const HABILIDADES = [
  ['Liderazgo', '#F0C4D4'],
  ['Pitch', '#F9D55B'],
  ['Trabajo en equipo', '#D2EBE7'],
  ['Enseñar jugando', '#F0C4D4'],
]

// Columnas: ícono | programa | para qué lo usa (en el medio, texto pegado a su lado izquierdo) | nivel (pegado a la derecha)
const ANCHO_NIVEL = 6 * medida.cuadrito.ancho + 5 * medida.cuadrito.separacion
// La columna del medio empieza en la mitad de la tabla (50%), corrida un poco a la izquierda
const COLUMNAS = `${medida.columnas.icono}px calc(50% - ${medida.columnas.icono + 40 + medida.columnas.usoCorrido}px) 1fr ${ANCHO_NIVEL}px`

const titulo = { fontFamily: "'Silkscreen', monospace", fontSize: 10, letterSpacing: 2, color: '#8A7D6B' }

// Ventana "Panel de control - Programas instalados"
export default function PanelControl({ onClose, onMinimize, z, onEnfocar }) {
  useMedidas()
  return (
    <Ventana
      nombre="control"
      titulo="Panel de control - Programas instalados"
      icono="/icons/panel-control.svg"
      menu={['Archivo', 'Ver', 'Ayuda']}
      colores={{ barraA: '#2B3FA8', barraB: '#86DCD2', sombra: '#E0568F' }}
      medidas={medida.ventana}
      onClose={onClose}
      onMinimize={onMinimize}
      z={z}
      onEnfocar={onEnfocar}
    >
      <div style={{ display: 'flex', flexDirection: 'column', height: '100%', fontFamily: estilo.fuenteTitulo, color: estilo.tinta }}>
        {/* Hoja blanca con la tabla */}
        <div style={{ flex: 1, minHeight: 0, overflow: 'hidden', padding: medida.margenInterno, background: '#fff', border: '2px solid #B7A88F' }}>
          <div style={{ display: 'grid', gridTemplateColumns: COLUMNAS, columnGap: 20, padding: '4px 14px 8px', ...titulo }}>
            <span />
            <span>PROGRAMA</span>
            <span>PARA QUÉ LO USA</span>
            <span>NIVEL</span>
          </div>

          {PROGRAMAS.map((p, i) => (
            <div key={p.nombre} style={{
              display: 'grid', gridTemplateColumns: COLUMNAS, columnGap: 20, alignItems: 'center',
              height: medida.fila.alto, padding: '0 14px',
              background: i % 2 === 0 ? '#FAF5EC' : 'transparent',
              fontSize: medida.texto.tamano,
            }}>
              <span style={{
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                width: 36, height: 36, background: p.color, color: p.letra,
                border: `2px solid ${estilo.tinta}`, fontSize: 13, fontWeight: 700,
              }}>{p.sigla}</span>
              <b>{p.nombre}</b>
              <span style={{ color: '#8A7D6B' }}>{p.uso}</span>
              <span style={{ display: 'flex', gap: medida.cuadrito.separacion }}>
                {[0, 1, 2, 3, 4, 5].map((n) => (
                  <i key={n} style={{ width: medida.cuadrito.ancho, height: medida.cuadrito.alto, background: n < p.nivel ? p.color : '#E3DCCB' }} />
                ))}
              </span>
            </div>
          ))}

          <h2 style={{ margin: '24px 0 12px 6px', fontSize: 22 }}>Habilidades blandas</h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, marginLeft: 6 }}>
            {HABILIDADES.map(([texto, color]) => (
              <span key={texto} style={{ padding: '8px 14px', border: `2px solid ${estilo.tinta}`, background: color, fontSize: 15 }}>{texto}</span>
            ))}
          </div>
        </div>

        {/* Barra de abajo */}
        <div style={{ marginTop: 4, padding: '4px 10px', border: '2px solid #B7A88F', fontSize: 14 }}>
          {PROGRAMAS.length} programas · espacio libre: infinito
        </div>
      </div>
    </Ventana>
  )
}
