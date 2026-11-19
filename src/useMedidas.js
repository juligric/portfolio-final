import { useEffect, useState } from 'react'

// Hace que el componente se redibuje cuando cambia una medida
// (al arrastrar la ventana o al usar el editor).
export function useMedidas() {
  const [, redibujar] = useState(0)
  useEffect(() => {
    const avisar = () => redibujar((n) => n + 1)
    window.addEventListener('medidas', avisar)
    return () => window.removeEventListener('medidas', avisar)
  }, [])
}

export const avisarCambio = () => window.dispatchEvent(new Event('medidas'))
