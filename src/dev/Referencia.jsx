import { useEffect, useState } from 'react'

// SOLO DESARROLLO: imagen del diseño encima, al 20%, para comparar.
// Tecla R = prender / apagar. Se borra antes del merge (con public/dev).
// pantalla = qué imagen mostrar: 'escritorio' o 'fotos' (recorte del diseño de fotos)
export default function Referencia({ pantalla = 'escritorio' }) {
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
  // La imagen de fotos es un recorte (902 x 856) del escritorio, agrandado 1.11 veces
  const estilo = pantalla === 'fotos'
    ? { left: 331, top: 96, width: 813 }
    : { left: 0, top: 0, width: '100%', height: '100%' }
  return (
    <img
      src={pantalla === 'fotos' ? '/dev/fotos-referencia.png' : '/dev/referencia.png'}
      alt=""
      style={{ position: 'absolute', opacity: 0.2, pointerEvents: 'none', zIndex: 999, ...estilo }}
    />
  )
}
