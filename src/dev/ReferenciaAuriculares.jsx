import { useEffect, useState } from 'react'

// SOLO DESARROLLO: captura del diseño de los auriculares al 20%.
// Tecla R = prender / apagar. Se borra antes del merge (con public/dev).
// La captura está agrandada 1.62 veces y su esquina está en (203, 219) del escenario.
export default function ReferenciaAuriculares() {
  const [visible, setVisible] = useState(true)
  useEffect(() => {
    const teclear = (e) => {
      if (e.key.toLowerCase() === 'r' && !['INPUT', 'TEXTAREA'].includes(e.target.tagName)) setVisible((v) => !v)
    }
    window.addEventListener('keydown', teclear)
    return () => window.removeEventListener('keydown', teclear)
  }, [])
  if (!visible) return null
  return (
    <img
      src="/dev/auriculares-referencia.png"
      alt=""
      style={{ position: 'absolute', left: 203, top: 219, width: 1832 / 1.62, opacity: 0.2, pointerEvents: 'none', zIndex: 999 }}
    />
  )
}
