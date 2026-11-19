import { useEffect, useState } from 'react'

// SOLO DESARROLLO: imagen de referencia, centrada y encima,, con 20% de opacidad.
// Tecla R = prender / apagar. Se borra antes del merge.
export default function Referencia({ src }) {
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const teclear = (e) => {
      if (e.key.toLowerCase() === 'r' && !['INPUT', 'TEXTAREA'].includes(e.target.tagName)) {
        setVisible((v) => !v)
      }
    }
    window.addEventListener('keydown', teclear)
    return () => window.removeEventListener('keydown', teclear)
  }, [])

  if (!visible) return null
  return (
    <img
      src={src}
      alt=""
      style={{ position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%, -50%)', opacity: 0.2, pointerEvents: 'none', zIndex: 999 }}
    />
  )
}
