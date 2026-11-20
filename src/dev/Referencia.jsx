import { useEffect, useState } from 'react'

// SOLO DESARROLLO: imagen del diseño encima, al 20%, para comparar.
// Tecla R = prender / apagar. Se borra antes del merge (con public/dev).
export default function Referencia() {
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
      src="/dev/referencia.png"
      alt=""
      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.2, pointerEvents: 'none', zIndex: 999 }}
    />
  )
}
