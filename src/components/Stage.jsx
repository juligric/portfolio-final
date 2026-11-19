import { useEffect, useState } from 'react'

// El diseño es de 1440x900. Todo se mide en esas unidades y el
// "escenario" se escala para entrar en la ventana.
const DESIGN_W = 1440
const DESIGN_H = 900

function useScale() {
  const calc = () => Math.min(window.innerWidth / DESIGN_W, window.innerHeight / DESIGN_H)
  const [scale, setScale] = useState(calc)
  useEffect(() => {
    const onResize = () => setScale(calc())
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])
  return scale
}

// Pantalla completa con el fondo + escenario de 1440x900 adentro
export default function Stage({ className = '', children, overlay }) {
  const scale = useScale()
  return (
    <main className={`screen ${className}`}>
      <div className="stage" style={{ transform: `translate(-50%, -50%) scale(${scale})` }}>
        {children}
      </div>
      {overlay}
    </main>
  )
}
