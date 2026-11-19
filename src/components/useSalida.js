import { useState } from 'react'

// Animación al cerrar o minimizar: primero se juega la animación y
// cuando termina recién se avisa (onClose / onMinimize).
// Uso: poné  className={saliendo ? 'saliendo' : ''}  y  onAnimationEnd={alTerminar}
export function useSalida(onClose, onMinimize) {
  const [saliendo, setSaliendo] = useState(null) // null | 'cerrar' | 'minimizar'

  const alTerminar = (e) => {
    if (e.target !== e.currentTarget) return // ignora animaciones de adentro
    if (saliendo === 'cerrar') onClose()
    if (saliendo === 'minimizar') onMinimize()
  }

  return {
    saliendo,
    alTerminar,
    cerrar: () => setSaliendo('cerrar'),
    minimizar: () => setSaliendo('minimizar'),
  }
}
