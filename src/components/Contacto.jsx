import Ventana from './Ventana.jsx'
import { useMedidas } from '../useMedidas.js'
import { contacto as medida, estilo } from '../medidas.js'
import './contacto.css'

// Cada fila: nombre, lo que se ve y a dónde lleva al hacer clic
const FILAS = [
  { etiqueta: 'Mail', texto: 'julietagric@gmail.com', enlace: 'mailto:julietagric@gmail.com' },
  { etiqueta: 'Instagram:', texto: '@juli_gric', enlace: 'https://www.instagram.com/juli_gric/' },
  { etiqueta: 'GitHub:', texto: 'github.com/juligric', enlace: 'https://github.com/juligric' },
  { etiqueta: 'LinkedIn:', texto: 'linkedin.com/in/julietagric', enlace: 'https://ar.linkedin.com/in/julieta-gric-1b2087404' },
  { etiqueta: 'Asunto:', texto: '¡Quiero trabajar con vos!', enlace: `mailto:julietagric@gmail.com?subject=${encodeURIComponent('¡Quiero trabajar con vos!')}` },
]

// Ventana "Contacto"
export default function Contacto({ onClose, onMinimize, z, onEnfocar }) {
  useMedidas()
  return (
    <Ventana
      nombre="contact"
      titulo="Contacto"
      icono="/icons/contacto.svg"
      menu={['Archivo', 'Edición', 'Insertar']}
      colores={{ barraA: '#E0609A', barraB: '#F28F43', sombra: '#86DCD2' }}
      medidas={medida.ventana}
      onClose={onClose}
      onMinimize={onMinimize}
      z={z}
      onEnfocar={onEnfocar}
      sinMaximizar // el botón de maximizar queda desactivado
    >
      <div style={{
        display: 'grid', gridTemplateColumns: `${medida.columnaEtiqueta}px 1fr`, columnGap: 16,
        gridAutoRows: medida.campo.alto, rowGap: medida.campo.separacion, alignContent: 'start', alignItems: 'center',
        height: '100%', padding: '14px 8px 0 18px', border: '2px solid #B7A88F',
        fontFamily: estilo.fuenteTitulo, color: estilo.tinta, fontSize: medida.texto.tamano,
      }}>
        {FILAS.flatMap((fila) => [
          <b key={`${fila.etiqueta}-e`}>{fila.etiqueta}</b>,
          <a
            key={`${fila.etiqueta}-c`}
            className="contacto-campo"
            style={{ height: '100%' }}
            href={fila.enlace}
            {...(fila.enlace.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          >{fila.texto}</a>,
        ])}
      </div>
    </Ventana>
  )
}
