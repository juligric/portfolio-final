import Ventana from './Ventana.jsx'
import { useMedidas } from '../useMedidas.js'
import { fotos, estilo } from '../medidas.js'

// Cada foto: color de relleno (hasta que pongas la foto real), texto y giro.
// Para usar una foto real agregá  src: '/fotos/patinando.jpg'  (en la carpeta public/fotos)
const FOTOS = [
  { color: '#F0C4D4', texto: 'patinando', giro: 4, src: '/fotos/patin.jpg' },
  { color: '#F9D55B', texto: 'egresada ORT', giro: -3, src: '/fotos/ort.jpg' },
  { color: '#9BD9D2', texto: 'madrija en Betel', giro: -3, src: '/fotos/madrija.jpg' },
  { color: '#F28F43', texto: 'mis hermanos', giro: 3, src: '/fotos/hermanos.jpg' },
]

function Polaroid({ foto }) {
  return (
    <figure style={{
      position: 'relative',
      width: fotos.polaroid.ancho,
      height: fotos.polaroid.alto,
      padding: '12px 12px 0',
      background: '#fff',
      border: `2px solid ${estilo.tinta}`,
      boxShadow: '5px 5px 0 rgba(42, 31, 51, .25)',
      transform: `rotate(${foto.giro}deg)`,
    }}>
      {/* Cinta amarilla */}
      <div style={{ position: 'absolute', top: -9, left: '50%', width: 62, height: 18, marginLeft: -31, background: '#F2D36B', opacity: 0.9 }} />
      {/* Foto (o cuadrado de color) */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        height: 160,
        background: foto.src ? `url(${foto.src}) center / cover` : foto.color,
        fontFamily: estilo.fuenteTitulo, fontSize: 10, letterSpacing: 1.5, color: estilo.tinta,
      }}>
        {!foto.src && '[ FOTO DE JULI ]'}
      </div>
      <figcaption style={{ marginTop: 8, fontFamily: estilo.fuenteTitulo, fontSize: 16 }}>{foto.texto}</figcaption>
    </figure>
  )
}

// Ventana "Fotos" con 4 polaroids
export default function Fotos({ onClose, onMinimize, z, onEnfocar }) {
  useMedidas()
  return (
    <Ventana
      nombre="fotos"
      titulo="Fotos"
      icono="/icons/photobooth.svg"
      menu={['Archivo', 'Ver', 'Presentación']}
      colores={{ barraA: '#F2559A', barraB: '#F28F43', sombra: '#86DCD2' }}
      medidas={fotos.ventana}
      onClose={onClose}
      onMinimize={onMinimize}
      z={z}
      onEnfocar={onEnfocar}
    >
      <div style={{
        height: '100%',
        padding: fotos.margenInterno,
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: fotos.separacion,
        justifyItems: 'center',
        alignContent: 'start',
        background: '#D2EBE7',
        border: '2px solid #B7A88F',
      }}>
        {FOTOS.map((foto) => <Polaroid key={foto.texto} foto={foto} />)}
      </div>
    </Ventana>
  )
}
