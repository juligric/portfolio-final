// Filtros de la cámara. Se dibuja cada cuadro del video en un canvas y,
// según el filtro, se le cambian los colores píxel por píxel.

export const FILTROS = ['Normal', 'Pixelado', 'Térmico', 'Negativo', 'Blanco y negro']

// Paleta del térmico (de frío a calor): azul -> rosa -> amarillo
const PALETA = [[43, 63, 168], [224, 96, 154], [249, 213, 91]]

// Tabla de 256 colores: según qué tan claro es el píxel, qué color le toca
const TABLA = Array.from({ length: 256 }, (_, i) => {
  const t = (i / 255) * (PALETA.length - 1)
  const a = PALETA[Math.min(Math.floor(t), PALETA.length - 2)]
  const b = PALETA[Math.min(Math.floor(t) + 1, PALETA.length - 1)]
  const k = t - Math.min(Math.floor(t), PALETA.length - 2)
  return a.map((c, n) => Math.round(c + (b[n] - c) * k))
})

const chico = document.createElement('canvas') // para el filtro pixelado

// Dibuja un cuadro del video (con espejo) y le aplica el filtro
export function dibujarCuadro(canvas, video, filtro) {
  const vw = video.videoWidth
  const vh = video.videoHeight
  if (!vw) return
  const ctx = canvas.getContext('2d', { willReadFrequently: true })
  const w = canvas.width
  const h = canvas.height

  // Recorte para que el video llene el cuadro sin deformarse
  const escala = Math.max(w / vw, h / vh)
  const sw = w / escala
  const sh = h / escala
  const sx = (vw - sw) / 2
  const sy = (vh - sh) / 2

  ctx.save()
  ctx.translate(w, 0)
  ctx.scale(-1, 1) // espejo, como un espejo de verdad
  if (filtro === 'Pixelado') {
    chico.width = Math.round(w / 12)
    chico.height = Math.round(h / 12)
    chico.getContext('2d').drawImage(video, sx, sy, sw, sh, 0, 0, chico.width, chico.height)
    ctx.imageSmoothingEnabled = false
    ctx.drawImage(chico, 0, 0, w, h)
  } else {
    ctx.drawImage(video, sx, sy, sw, sh, 0, 0, w, h)
  }
  ctx.restore()

  if (filtro === 'Térmico' || filtro === 'Negativo' || filtro === 'Blanco y negro') {
    const imagen = ctx.getImageData(0, 0, w, h)
    const d = imagen.data
    for (let i = 0; i < d.length; i += 4) {
      if (filtro === 'Negativo') {
        d[i] = 255 - d[i]
        d[i + 1] = 255 - d[i + 1]
        d[i + 2] = 255 - d[i + 2]
      } else {
        const gris = Math.round(d[i] * 0.3 + d[i + 1] * 0.59 + d[i + 2] * 0.11)
        if (filtro === 'Blanco y negro') {
          d[i] = d[i + 1] = d[i + 2] = gris
        } else {
          ;[d[i], d[i + 1], d[i + 2]] = TABLA[gris]
        }
      }
    }
    ctx.putImageData(imagen, 0, 0)
  }
}
