import Ventana from './Ventana.jsx'
import { useMedidas } from '../useMedidas.js'
import { cv as medida, estilo } from '../medidas.js'

// El PDF que se descarga: copialo a la carpeta public/ con este nombre
const ARCHIVO_CV = '/CV-Juli-Gric.pdf'
const NOMBRE_AL_DESCARGAR = 'CV Juli Gric.pdf'

// Cada raya gris = una línea de texto de relleno (el ancho es el % de la hoja)
const PROYECTOS = [90, 75, 84, 60]
const EXPERIENCIA = [84, 66, 78]
const STACK = ['Python', 'Next.js', 'OpenCV', 'YOLOv8', 'Unity', 'Figma']

const titulo = { margin: '22px 0 10px', fontFamily: "'Silkscreen', monospace", fontSize: 10, letterSpacing: 3, color: '#E0609A' }

function Rayas({ anchos }) {
  return anchos.map((ancho, i) => (
    <div key={i} style={{ width: `${ancho}%`, height: 7, marginBottom: 10, background: '#E8DFCC' }} />
  ))
}

// Ventana "CV.pdf - Visor": una hoja de muestra y el botón para descargar el CV
export default function Cv({ onClose, onMinimize, z, onEnfocar }) {
  useMedidas()
  return (
    <Ventana
      nombre="cv"
      titulo="CV.pdf - Visor"
      icono="/icons/cv-pdf.svg"
      menu={['Archivo', 'Ver']}
      colores={{ barraA: '#2A2035', barraB: '#D9609A', sombra: '#FFD43B' }}
      medidas={medida.ventana}
      onClose={onClose}
      onMinimize={onMinimize}
      z={z}
      onEnfocar={onEnfocar}
      sinMaximizar // el botón de maximizar queda desactivado
    >
      <div style={{
        display: 'flex', flexDirection: 'column', alignItems: 'center', height: '100%', padding: '19px 0 0',
        background: '#D8CDBB', border: '2px solid #B7A88F', fontFamily: estilo.fuenteTitulo, color: estilo.tinta,
      }}>
        {/* La hoja */}
        <div style={{ width: medida.pagina.ancho, height: medida.pagina.alto, padding: '24px 24px 0', background: '#fff', boxShadow: '6px 6px 0 #A89F92' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <img src="/avatares/madrija.svg" alt="" draggable="false" style={{ width: 58, imageRendering: 'pixelated' }} />
            <div>
              <h1 style={{ fontSize: 28, lineHeight: 1.1 }}>Juli Gric</h1>
              <p style={{ marginTop: 6, color: '#8A7D6B', fontSize: 12 }}>Desarrolladora · Egresada ORT 2026 (TIC)</p>
            </div>
          </div>
          <div style={{ height: 3, margin: '14px 0 0', background: '#E0609A' }} />

          <h2 style={titulo}>PROYECTOS</h2>
          <Rayas anchos={PROYECTOS} />
          <h2 style={{ ...titulo, marginTop: 30 }}>EXPERIENCIA</h2>
          <Rayas anchos={EXPERIENCIA} />
          <h2 style={{ ...titulo, marginTop: 30 }}>STACK</h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {STACK.map((nombre) => (
              <span key={nombre} style={{ padding: '5px 12px', background: '#D2EBE7', fontSize: 12 }}>{nombre}</span>
            ))}
          </div>
        </div>

        {/* Botón de descarga */}
        <a
          href={ARCHIVO_CV}
          download={NOMBRE_AL_DESCARGAR}
          style={{
            display: 'flex', alignItems: 'center', justifyContent: 'center', width: medida.pagina.ancho, height: 33, marginTop: 18,
            background: '#E0609A', border: `2px solid ${estilo.tinta}`, color: '#fff', textDecoration: 'none', fontWeight: 700, fontSize: 15,
          }}
        >Descargar CV.pdf</a>
      </div>
    </Ventana>
  )
}
