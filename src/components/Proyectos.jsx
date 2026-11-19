import { useState } from 'react'
import Ventana from './Ventana.jsx'
import { useMedidas } from '../useMedidas.js'
import { proyectos, estilo } from '../medidas.js'
import { PROYECTOS } from '../proyectos.js'

// Ventana "Proyectos": una carpeta con un ícono por proyecto.
// Un clic selecciona, doble clic abre la ventana del proyecto (onAbrir).
export default function Proyectos({ onClose, onMinimize, z, onEnfocar, onAbrir }) {
  useMedidas()
  const [elegido, setElegido] = useState('laika')
  const actual = PROYECTOS.find((p) => p.id === elegido)

  return (
    <Ventana
      nombre="projects"
      titulo="C:\JULI\Proyectos"
      icono="/icons/proyectos.svg"
      menu={['Archivo', 'Edición', 'Ver', 'Favoritos', 'Ayuda']}
      colores={{ barraA: '#2B3FA8', barraB: '#D9609A', sombra: '#E0568F' }}
      medidas={proyectos.ventana}
      onClose={onClose}
      onMinimize={onMinimize}
      z={z}
      onEnfocar={onEnfocar}
    >
      <div style={{ display: 'flex', flexDirection: 'column', height: '100%', fontFamily: estilo.fuenteTitulo }}>
        {/* Hoja blanca con la dirección y los íconos */}
        <div style={{ flex: 1, minHeight: 0, background: '#fff', border: '2px solid #B7A88F', padding: proyectos.margenInterno }}>
          <div style={{ padding: '6px 10px', marginBottom: 14, borderTop: '3px solid #B7A88F', borderLeft: '3px solid #B7A88F', fontSize: 15 }}>
            Dirección: C:\JULI\Proyectos
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: `repeat(4, ${proyectos.grilla.columna}px)`, gridAutoRows: proyectos.grilla.fila }}>
            {PROYECTOS.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setElegido(p.id)}
                onDoubleClick={() => onAbrir(p)}
                style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, border: 0, background: 'none', cursor: 'pointer', font: 'inherit', color: estilo.tinta }}
              >
                {/* Caja de 60px de alto: los íconos quedan apoyados abajo */}
                <span style={{ display: 'flex', alignItems: 'flex-end', height: 60 }}>
                  <img src={`/icons/${p.icono}.svg`} alt="" draggable="false" style={{ imageRendering: 'pixelated' }} />
                </span>
                <span style={{
                  maxWidth: 120, padding: '1px 4px', fontSize: proyectos.texto.tamano, lineHeight: 1.2,
                  background: elegido === p.id ? '#1E3AB0' : 'none',
                  color: elegido === p.id ? '#fff' : estilo.tinta,
                }}>{p.nombre}</span>
              </button>
            ))}
          </div>
        </div>
        {/* Barra de abajo */}
        <div style={{ margin: '4px 0 0', padding: '4px 10px', border: '2px solid #B7A88F', fontSize: 14 }}>
          {PROYECTOS.length} objetos · 1 seleccionado: {actual?.nombre}
        </div>
      </div>
    </Ventana>
  )
}
