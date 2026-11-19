import Ventana from './Ventana.jsx'
import { useMedidas } from '../useMedidas.js'
import { terminal, estilo } from '../medidas.js'

// Colores del texto
const COLOR = {
  celeste: '#9FE3DC',
  rosa: '#F2559A',
  blanco: '#FFFFFF',
  amarillo: '#FFD43B',
  gris: '#8A8393',
}

// Cada línea es: color, texto  (se pueden poner varios pares en la misma línea)
const LINEAS = [
  ['celeste', 'Gricdows 26 [versión 2026.11]'],
  ['celeste', '(c) Juli Gric. Todos los bugs reservados.'],
  [],
  ['rosa', 'C:\\JULI> whoami'],
  ['blanco', 'juli gric · dev · madrija · patinadora'],
  [],
  ['rosa', 'C:\\JULI> bandit --status'],
  ['amarillo', 'nivel 34/34 completado [OK]'],
  [],
  ['rosa', 'C:\\JULI> sudo hacer-tp'],
  ['blanco', 'buen intento. el TP lo hacés vos.'],
  [],
  ['rosa', 'C:\\JULI> laika'],
  [],
  ['blanco', '     / \\__'],
  ['blanco', '    (    @\\___'],
  ['blanco', '    /         O'],
  ['blanco', '   /   (_____/'],
  ['blanco', '  /_____/   U     ', 'celeste', 'WOOF! víctima detectada a 3 m'],
  [],
  ['rosa', 'C:\\JULI> help'],
  ['blanco', 'whoami  proyectos  bandit  laika  cafe  ls -a'],
  ['gris', '(hay más comandos escondidos...)'],
  [],
  ['rosa', 'C:\\JULI> ', 'rosa', '█'],
]

// Ventana "Terminal"
export default function Terminal({ onClose, onMinimize, z, onEnfocar }) {
  useMedidas()
  return (
    <Ventana
      nombre="terminal"
      titulo="Terminal - C:\JULI"
      icono="/icons/terminal.svg"
      colores={{ barraA: '#5B2A86', barraB: '#F2559A', sombra: '#FFD43B' }}
      medidas={terminal.ventana}
      onClose={onClose}
      onMinimize={onMinimize}
      z={z}
      onEnfocar={onEnfocar}
    >
      <div style={{
        height: '100%',
        padding: terminal.margenInterno,
        background: '#2A2035',
        border: '2px solid #B7A88F',
        fontFamily: estilo.fuenteTexto,
        fontSize: terminal.texto.tamano,
        lineHeight: terminal.texto.interlineado,
        whiteSpace: 'pre',
        overflow: 'hidden',
      }}>
        {LINEAS.map((linea, i) => (
          <div key={i} style={{ minHeight: '1lh' }}>
            {[0, 2].map((n) => linea[n] && <span key={n} style={{ color: COLOR[linea[n]] }}>{linea[n + 1]}</span>)}
          </div>
        ))}
      </div>
    </Ventana>
  )
}
