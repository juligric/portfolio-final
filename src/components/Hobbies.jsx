import Ventana from './Ventana.jsx'
import { useMedidas } from '../useMedidas.js'
import { hobbies as medida, estilo } from '../medidas.js'

const TARJETAS = [
  { titulo: 'Patín artístico', color: '#F0C4D4', dibujo: '/avatares/patinadora.svg', etiqueta: 'compito',
    texto: 'Compite en patín artístico. Equilibrio, constancia y muchas caídas con estilo.' },
  { titulo: 'Madrija en Betel', color: '#D2EBE7', dibujo: '/avatares/madrija.svg', etiqueta: '4 a 17 años',
    texto: 'Acompaña grupos de chicos de 9 a 15 años: peulot, juegos, debates y mucho ruido.' },
]

// Ventana "Hobbies"
export default function Hobbies({ onClose, onMinimize, z, onEnfocar }) {
  useMedidas()
  return (
    <Ventana
      nombre="hobbies"
      titulo="Hobbies"
      icono="/icons/hobbies.svg"
      colores={{ barraA: '#86DCD2', barraB: '#E0609A', sombra: '#F28F43' }}
      medidas={medida.ventana}
      onClose={onClose}
      onMinimize={onMinimize}
      z={z}
      onEnfocar={onEnfocar}
      sinMaximizar // el botón de maximizar queda desactivado
    >
      <div style={{
        display: 'flex', flexDirection: 'column', gap: medida.separacion, height: '100%',
        padding: medida.margenInterno, background: '#fff', border: '2px solid #B7A88F',
        fontFamily: estilo.fuenteTitulo, color: estilo.tinta,
      }}>
        {/* Las dos tarjetas */}
        <div style={{ flex: 1, minHeight: 0, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: medida.separacion }}>
          {TARJETAS.map((t) => (
            <div key={t.titulo} style={{ display: 'flex', flexDirection: 'column', padding: '22px 20px 20px', background: t.color, border: `2px solid ${estilo.tinta}` }}>
              <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'flex-end', height: 150 }}>
                <img src={t.dibujo} alt="" draggable="false" style={{ imageRendering: 'pixelated' }} />
              </div>
              <h2 style={{ margin: '26px 0 10px', fontSize: medida.titulo.tamano }}>{t.titulo}</h2>
              <p style={{ fontSize: medida.texto.tamano, lineHeight: 1.4 }}>{t.texto}</p>
              <span style={{ alignSelf: 'flex-start', marginTop: 'auto', padding: '4px 10px', border: `2px solid ${estilo.tinta}`, background: '#F9D55B', fontSize: 14 }}>{t.etiqueta}</span>
            </div>
          ))}
        </div>

        {/* Cartel amarillo de Patín Run */}
        <div style={{ flex: 'none', display: 'flex', alignItems: 'center', gap: 30, height: medida.cartel.alto, padding: '0 28px', background: '#F9D55B', border: `2px solid ${estilo.tinta}` }}>
          <img src="/icons/patin-run.svg" alt="" draggable="false" style={{ width: 56, imageRendering: 'pixelated' }} />
          <p style={{ fontSize: medida.texto.tamano, lineHeight: 1.4 }}>
            ¿Te animás a superar su récord? Abrí Patín Run en el escritorio. HI 00420
          </p>
        </div>
      </div>
    </Ventana>
  )
}
