import { useState } from 'react'
import Ventana from './Ventana.jsx'
import { useMedidas } from '../useMedidas.js'
import { proyecto as medida, estilo } from '../medidas.js'

const COLOR_TAG = { amarillo: '#F9D55B', rosa: '#F0C4D4', celeste: '#D2EBE7', blanco: '#FFFFFF' }

// Ventana de un proyecto. Los datos vienen de proyectos.js
export default function Proyecto({ proyecto: p, onClose, onMinimize, z, onEnfocar }) {
  useMedidas()
  // Galería: las imágenes y, al final, el video (si hay)
  const items = [...p.imagenes.map((src) => ({ tipo: 'img', src })), ...(p.video ? [{ tipo: 'video', src: p.video }] : [])]
  const [actual, setActual] = useState(0)
  const [anchas, setAnchas] = useState({}) // qué imágenes son anchas (se recortan) o altas (se ven enteras)
  const ir = (paso) => setActual((actual + paso + items.length) % items.length)
  const item = items[actual]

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
        {/* Imágenes y video (o un recuadro de color mientras no haya nada) */}
        <div style={{
          position: 'relative', flex: 'none', height: medida.media.alto,
          background: p.colorMedia, border: `2px solid ${estilo.tinta}`, overflow: 'hidden',
        }}>
          {item?.tipo === 'img' && (
            <img
              key={item.src}
              src={item.src}
              alt={p.nombre}
              onClick={() => items.length > 1 && ir(1)}
              onLoad={(e) => setAnchas((a) => ({ ...a, [item.src]: e.target.naturalWidth > e.target.naturalHeight * 1.2 }))}
              style={{ width: '100%', height: '100%', objectFit: anchas[item.src] ? 'cover' : 'contain', cursor: items.length > 1 ? 'pointer' : 'default' }}
            />
          )}
          {item?.tipo === 'video' && (
            <video key={item.src} src={item.src} controls autoPlay playsInline style={{ width: '100%', height: '100%', background: '#000' }} />
          )}
          {!item && (
            <span style={{
              position: 'absolute', right: 10, bottom: 8, fontFamily: "'Silkscreen', monospace", fontSize: 10, letterSpacing: 1.5,
              color: p.textoClaro ? '#F4ECDD' : '#5A5260',
            }}>{p.textoMedia}</span>
          )}

          {/* Flechas y puntitos (solo si hay más de una) */}
          {items.length > 1 && (
            <>
              {[['‹', -1, { left: 8 }], ['›', 1, { right: 8 }]].map(([signo, paso, lado]) => (
                <button key={signo} type="button" aria-label={paso < 0 ? 'Anterior' : 'Siguiente'} onClick={() => ir(paso)}
                  style={{ position: 'absolute', top: '50%', marginTop: -15, width: 30, height: 30, padding: 0, border: 0, ...lado, background: '#F4ECDD', boxShadow: '2px 2px 0 #fff inset, -3px -3px 0 #B7A88F inset', color: estilo.tinta, font: "700 20px 'Pixelify Sans', monospace", cursor: 'pointer' }}
                >{signo}</button>
              ))}
              <div style={{ position: 'absolute', left: 0, right: 0, bottom: 8, display: 'flex', justifyContent: 'center', gap: 6, pointerEvents: 'none' }}>
                {items.map((_, n) => (
                  <i key={n} style={{ width: 8, height: 8, background: n === actual ? '#E0609A' : '#F4ECDD', border: `1px solid ${estilo.tinta}` }} />
                ))}
              </div>
            </>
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
              onClick={() => (b.video ? setActual(items.length - 1) : b.url && window.open(b.url, '_blank', 'noopener'))}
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
