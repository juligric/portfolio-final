import { useEffect, useRef, useState } from 'react'
import Ventana from './Ventana.jsx'
import { useMedidas } from '../useMedidas.js'
import { photobooth as medida, estilo } from '../medidas.js'
import { FILTROS, dibujarCuadro } from '../filtros.js'

const COLOR_FOTO = ['#D2EBE7', '#F0C4D4', '#F9D55B']
const ESCALA = 1.5 // el canvas se dibuja más grande para que se vea nítido
const MAX_PIXELES = 500000 // tope para que no se trabe al maximizar
const zoom = (px) => `calc(var(--zoom, 1) * ${px}px)` // se agranda al maximizar la ventana
const espera = (ms) => new Promise((resolver) => setTimeout(resolver, ms))

// Ventana "Photobooth": prende la cámara, aplica filtros y saca 3 fotos
export default function Photobooth({ onClose, onMinimize, z, onEnfocar }) {
  useMedidas()
  const videoRef = useRef(null)
  const canvasRef = useRef(null)
  const filtroRef = useRef('Normal') // el dibujo lee el filtro actual desde acá
  const [filtro, setFiltro] = useState('Normal')
  const [estado, setEstado] = useState('pidiendo') // pidiendo | lista | error
  const [fotos, setFotos] = useState([null, null, null])
  const [cuenta, setCuenta] = useState(0) // número grande de la cuenta regresiva
  const [sacando, setSacando] = useState(false)
  const [flash, setFlash] = useState(false) // destello blanco al sacar la foto

  // Prender la cámara al abrir y apagarla al cerrar
  useEffect(() => {
    let parar = false
    let stream
    let cuadro
    const dibujar = () => {
      if (parar) return
      // El canvas se adapta al tamaño del recuadro (cambia al maximizar)
      const c = canvasRef.current
      if (c.clientWidth) {
        const k = Math.min(ESCALA, Math.sqrt(MAX_PIXELES / (c.clientWidth * c.clientHeight)))
        const w = Math.round(c.clientWidth * k)
        const h = Math.round(c.clientHeight * k)
        if (c.width !== w || c.height !== h) { c.width = w; c.height = h }
      }
      dibujarCuadro(c, videoRef.current, filtroRef.current)
      cuadro = requestAnimationFrame(dibujar)
    }

    if (!navigator.mediaDevices?.getUserMedia) {
      setEstado('error')
      return
    }
    navigator.mediaDevices.getUserMedia({ video: true, audio: false })
      .then((s) => {
        if (parar) return s.getTracks().forEach((t) => t.stop())
        stream = s
        videoRef.current.srcObject = s
        videoRef.current.play()
        setEstado('lista')
        dibujar()
      })
      .catch(() => setEstado('error'))

    return () => {
      parar = true
      cancelAnimationFrame(cuadro)
      stream?.getTracks().forEach((t) => t.stop())
    }
  }, [])

  const elegirFiltro = (nombre) => {
    filtroRef.current = nombre
    setFiltro(nombre)
  }

  // 3 fotos seguidas, cada una con cuenta regresiva 3, 2, 1
  const sacarFotos = async () => {
    setSacando(true)
    setFotos([null, null, null])
    for (let i = 0; i < 3; i++) {
      for (let n = 3; n >= 1; n--) {
        setCuenta(n)
        await espera(400)
      }
      setCuenta(0)
      const foto = canvasRef.current.toDataURL('image/png')
      setFotos((actuales) => actuales.map((f, k) => (k === i ? foto : f)))
      setFlash(true) // destello
      await espera(80)
      setFlash(false)
      await espera(500)
    }
    setSacando(false)
  }

  const boton = (activo) => (activo
    ? { background: '#E0609A', color: '#fff', border: `2px solid ${estilo.tinta}` }
    : { background: '#F4ECDD', color: estilo.tinta, border: 0, boxShadow: '2px 2px 0 #fff inset, -3px -3px 0 #B7A88F inset' })

  return (
    <Ventana
      nombre="photo"
      titulo="Photobooth"
      icono="/icons/photobooth.svg"
      colores={{ barraA: '#2B3FA8', barraB: '#86DCD2', sombra: '#E0568F' }}
      medidas={medida.ventana}
      onClose={onClose}
      onMinimize={onMinimize}
      z={z}
      onEnfocar={onEnfocar}
      maximizada // se abre maximizada
    >
      <div style={{
        display: 'grid', gridTemplateColumns: `1fr ${zoom(medida.boton.ancho)}`, gridTemplateRows: 'minmax(0, 1fr)', columnGap: 20,
        height: '100%', padding: medida.margenInterno, borderTop: '2px solid #B7A88F',
        fontFamily: estilo.fuenteTitulo, color: estilo.tinta,
      }}>
        {/* Columna izquierda: cámara y miniaturas */}
        <div style={{ display: 'flex', flexDirection: 'column', minHeight: 0 }}>
          <div style={{
            position: 'relative', flex: 1, minHeight: 0,
            border: `2px solid ${estilo.tinta}`, overflow: 'hidden',
            background: 'linear-gradient(#2B3FA8, #E0609A 60%, #F9D55B)',
          }}>
            <video ref={videoRef} muted playsInline style={{ position: 'absolute', width: 1, height: 1, opacity: 0, pointerEvents: 'none' }} />
            <canvas
              ref={canvasRef}
              style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', display: estado === 'lista' ? 'block' : 'none' }}
            />
            {estado !== 'lista' && (
              <p style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24, textAlign: 'center', color: '#fff', fontSize: 15 }}>
                {estado === 'pidiendo' ? 'prendiendo la cámara...' : 'no se pudo prender la cámara. Revisá el permiso del navegador.'}
              </p>
            )}
            {/* Destello blanco: aparece de golpe y se desvanece */}
            <div style={{ position: 'absolute', inset: 0, background: '#fff', pointerEvents: 'none', opacity: flash ? 1 : 0, transition: flash ? 'none' : 'opacity 0.4s ease-out' }} />
            {cuenta > 0 && (
              <span style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: zoom(110), fontWeight: 700, textShadow: `4px 4px 0 ${estilo.tinta}` }}>{cuenta}</span>
            )}
          </div>

          <div style={{ display: 'flex', gap: medida.miniatura.separacion, marginTop: 14, flex: 'none' }}>
            {fotos.map((foto, i) => {
              const caja = {
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                flex: 1, height: zoom(medida.miniatura.alto),
                border: `2px solid ${estilo.tinta}`, background: COLOR_FOTO[i],
                fontFamily: "'Silkscreen', monospace", fontSize: 9, letterSpacing: 1.5, color: '#5A5260',
              }
              // Con foto: un clic la descarga
              return foto
                ? <a key={i} href={foto} download={`foto-${i + 1}.png`} style={caja}><img src={foto} alt={`Foto ${i + 1}`} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /></a>
                : <div key={i} style={caja}>[ FOTO {i + 1} ]</div>
            })}
          </div>
        </div>

        {/* Columna derecha: filtros y botón */}
        <div style={{ display: 'flex', flexDirection: 'column', minHeight: 0 }}>
          <h2 style={{ fontSize: zoom(20), margin: '2px 0 10px' }}>Filtros</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: zoom(medida.boton.separacion) }}>
            {FILTROS.map((nombre) => (
              <button
                key={nombre}
                type="button"
                onClick={() => elegirFiltro(nombre)}
                style={{ width: '100%', height: zoom(medida.boton.alto), fontFamily: estilo.fuenteTitulo, fontWeight: 700, fontSize: zoom(14), cursor: 'pointer', ...boton(nombre === filtro) }}
              >{nombre}</button>
            ))}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 'auto' }}>
            <button
              type="button"
              aria-label="Sacar 3 fotos"
              disabled={estado !== 'lista' || sacando}
              onClick={sacarFotos}
              style={{ flex: 'none', width: zoom(61), height: zoom(61), borderRadius: '50%', border: `3px solid ${estilo.tinta}`, background: '#E0609A', cursor: 'pointer', opacity: estado !== 'lista' || sacando ? 0.5 : 1 }}
            />
            <span style={{ fontSize: zoom(15), whiteSpace: 'nowrap' }}>sacar 3 fotos</span>
          </div>
        </div>
      </div>
    </Ventana>
  )
}
