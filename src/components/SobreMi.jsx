import Ventana from './Ventana.jsx'
import { useMedidas } from '../useMedidas.js'
import { sobreMi, estilo } from '../medidas.js'

// Ventana "Bloc de notas" con el texto de Sobre mí
export default function SobreMi({ onClose, onMinimize, z, onEnfocar }) {
  useMedidas()
  return (
    <Ventana
      nombre="sobreMi"
      titulo="sobre_mi.txt - Bloc de notas"
      icono="/icons/sobre-mi.svg"
      menu={['Archivo', 'Edición', 'Formato', 'Ver', 'Ayuda']}
      colores={{ barraA: '#1E3AB0', barraB: '#F2559A', sombra: '#E0568F' }}
      medidas={sobreMi.ventana}
      onClose={onClose}
      onMinimize={onMinimize}
      z={z}
      onEnfocar={onEnfocar}
    >
      {/* Hoja blanca */}
      <div style={{
        height: '100%',
        padding: sobreMi.margenInterno,
        background: '#fff',
        border: '2px solid #B7A88F',
        fontFamily: estilo.fuenteTexto,
        fontSize: sobreMi.texto.tamano,
        lineHeight: sobreMi.texto.interlineado,
      }}>
        <h1 style={{ fontFamily: estilo.fuenteTitulo, fontSize: sobreMi.saludo.tamano, marginBottom: 20 }}>
          {'> '}<span style={{ color: estilo.rosa }}>hola!</span> soy juli gric_
        </h1>
        <p>Programadora y egresada 2026 de ORT (orientación TIC). Madrija en Betel y patinadora artística.</p>
        <p style={{ marginTop: 20 }}>Me encanta usar la tecnología para resolver problemas reales, desde un robot que busca víctimas en un derrumbe hasta juegos donde los dibujos de los chicos cobran vida.</p>
        <p style={{ marginTop: 20 }}>Cuando no estoy programando, estoy en la pista de patín o planificando la próxima peulá.</p>
        <p style={{ marginTop: 20 }}>
          * lideré el área de IA de LAIKA<br />
          * pasé los 34 niveles de OverTheWire Bandit<br />
          * sigo buscando el ; que perdí en 2023
        </p>
      </div>
      <div style={{ padding: '4px 8px', fontSize: 13, fontFamily: estilo.fuenteTitulo }}>
        Lín 1, Col 1 · UTF-8 · 100% Juli
      </div>
    </Ventana>
  )
}
