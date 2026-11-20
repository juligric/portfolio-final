import { useState } from 'react'

// Animación de cierre de las pantallas: primero se juega la animación (0,22 s)
// y recién después se avisa que se cierra.
export function useCierre(onCerrar) {
  const [cerrando, setCerrando] = useState(false)
  const cerrar = (despues = onCerrar) => {
    if (cerrando) return
    setCerrando(true)
    setTimeout(despues, 220)
  }
  return { cerrando, cerrar }
}
