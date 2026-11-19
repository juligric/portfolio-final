import { useState } from 'react'
import Ventana from './Ventana.jsx'
import { useMedidas } from '../useMedidas.js'
import { proyecto as medida, estilo } from '../medidas.js'

const COLOR_TAG = { amarillo: '#F9D55B', rosa: '#F0C4D4', celeste: '#D2EBE7', blanco: '#FFFFFF' }

// Ventana de un proyecto. Los datos vienen de proyectos.js
export default function Proyecto({ proyecto: p, onClose, onMinimize, z, onEnfocar }) {
  useMedidas()
  // Cada ventana tiene su propia posición (centrada al abrir)
  const [ventana] = useState(() => ({
    ...medida.ventana,
    y: Math.round((900 - p.alto - 8) / 2),
    alto: p.alto,
  }))

  return (
    <Ventana
      nombre={p.id}
      titulo={p.titulo}
      icono={`/icons/${p.icono}.svg`}
      colores={{ barraA: p.barra[0], barraB: p.barra[1], sombra: p.sombra }}
      medidas={ventana}
      onClose={onClose}
      onMinimize={onMinimize}
      z={z}
      onEnfocar={onEnfocar}
    >
      <div style={{
        display: 'flex', flexDirection: 'column', height: '100%',
        padding: medida.margenInterno, background: '#fff', border: '2px solid #B7A88F',
        fontFamily: estilo.fuenteTitulo, color: estilo.tinta,
      }}>
        {/* Imagen, video o recuadro de color (mientras no haya nada) */}
        <div style={{
          position: 'relative', flex: 'none', height: medida.media.alto,
          background: p.colorMedia, border: `2px solid ${estilo.tinta}`, overflow: 'hidden',
        }}>
          {p.imagenes[0] && <img src={p.imagenes[0]} alt={p.nombre} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />}
          {!p.imagenes[0] && p.video && <video src={p.video} controls style={{ width: '100%', height: '100%', objectFit: 'cover' }} />}
          {!p.imagenes[0] && !p.video && (
            <span style={{
              position: 'absolute', right: 10, bottom: 8, fontFamily: "'Silkscreen', monospace", fontSize: 10, letterSpacing: 1.5,
              color: p.textoClaro ? '#F4ECDD' : '#5A5260',
            }}>{p.textoMedia}</span>
          )}
        </div>

        <h1 style={{ margin: '18px 0 2px', fontSize: medida.titulo.tamano, lineHeight: 1.1 }}>{p.nombre}</h1>
        <p style={{ color: '#8A7D6B', fontSize: medida.subtitulo.tamano }}>{p.subtitulo}</p>

        {/* Etiquetas */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, margin: '12px 0' }}>
          {p.tags.map(([texto, color]) => (
            <span key={texto} style={{ padding: '3px 10px', border: `2px solid ${estilo.tinta}`, background: COLOR_TAG[color], fontSize: 13 }}>{texto}</span>
          ))}
        </div>

        {/* Puntos */}
        {p.puntos.map((punto) => (
          <p key={punto} style={{ marginBottom: 8, fontSize: medida.texto.tamano, lineHeight: 1.35 }}>{'> '}{punto}</p>
        ))}

        {/* Botones (siempre abajo) */}
        <div style={{ display: 'flex', gap: 14, marginTop: 'auto' }}>
          {p.botones.map((b, i) => (
            <button
              key={b.texto}
              type="button"
              onClick={() => b.url && window.open(b.url, '_blank')}
              style={i === 0
                ? { padding: '10px 24px', border: `2px solid ${estilo.tinta}`, background: '#E0609A', color: '#fff', font: "700 15px 'Pixelify Sans', monospace", cursor: 'pointer' }
                : { padding: '10px 24px', border: 0, background: '#F4ECDD', boxShadow: '3px 3px 0 #B7A88F', color: estilo.tinta, font: "700 15px 'Pixelify Sans', monospace", cursor: 'pointer' }}
            >{b.texto}</button>
          ))}
        </div>
      </div>
    </Ventana>
  )
}
