import { useEffect, useRef } from 'react'
import Ventana from './Ventana.jsx'
import { useMedidas } from '../useMedidas.js'
import { patinRun as medida } from '../medidas.js'
import { crearJuego } from '../patinRun.js'

// Ventana "Patín Run - sin conexión": el juego va en un canvas (ver patinRun.js)
export default function PatinRun({ onClose, onMinimize, z, onEnfocar }) {
  useMedidas()
  const canvasRef = useRef(null)
  const juegoRef = useRef(null)

  useEffect(() => {
    const juego = crearJuego(canvasRef.current)
    juegoRef.current = juego
    // Espacio (o flecha arriba / W) = saltar
    const teclear = (e) => {
      if (!['Space', 'ArrowUp', 'KeyW'].includes(e.code)) return
      e.preventDefault()
      document.activeElement?.blur()
      juego.accion(e.repeat)
    }
    window.addEventListener('keydown', teclear)
    return () => {
      window.removeEventListener('keydown', teclear)
      juego.parar()
    }
  }, [])

  return (
    <Ventana
      nombre="skate"
      titulo="Patín Run - sin conexión"
      icono="/icons/patin-run.svg"
      menu={['Juego', 'Ayuda']}
      colores={{ barraA: '#E0609A', barraB: '#F6C85A', sombra: '#1E3AB0' }}
      medidas={medida.ventana}
      onClose={onClose}
      onMinimize={onMinimize}
      z={z}
      onEnfocar={onEnfocar}
    >
      <div style={{ height: '100%', background: '#fff', border: '2px solid #B7A88F' }}>
        <canvas
          ref={canvasRef}
          width={780}
          height={360}
          onPointerDown={() => juegoRef.current?.accion(false)}
          style={{ display: 'block', width: '100%', height: '100%', objectFit: 'contain', imageRendering: 'pixelated' }}
        />
      </div>
    </Ventana>
  )
}
