// REGLAS de "Atrapá los bugs" (Buscabugs). Sin nada de pantalla acá.
// Hay que tocar los bugs que aparecen antes de que se escapen.
// Las flores no se tocan: restan un punto.

export const TIEMPO = 30 // segundos que dura cada partida

export const NIVELES = [
  // columnas x filas del tablero · cuánto dura cada bug en pantalla (ms) ·
  // cada cuánto aparece uno nuevo (ms) · chance de flor (0 a 1) · bugs para ganar
  { id: 'facil', nombre: 'Fácil', columnas: 3, filas: 3, dura: 1400, cada: 1000, flores: 0, meta: 12 },
  { id: 'medio', nombre: 'Medio', columnas: 4, filas: 4, dura: 1000, cada: 750, flores: 0.25, meta: 20 },
  { id: 'dificil', nombre: 'Difícil', columnas: 5, filas: 5, dura: 750, cada: 550, flores: 0.35, meta: 28 },
]

// Elige una celda libre al azar (o null si está todo ocupado)
export function celdaLibre(vivos, n) {
  const libres = Array.from({ length: n.columnas * n.filas }, (_, i) => i).filter((i) => !vivos[i])
  return libres.length ? libres[Math.floor(Math.random() * libres.length)] : null
}
