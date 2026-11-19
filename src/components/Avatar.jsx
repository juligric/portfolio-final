// Avatar pixel art (192x192). Cada fila: [x, y, ancho, color]. El alto es siempre 12.
const PELO = '#5A3426'
const PIEL = '#F6D2B8'
const REMERA = '#86DCD2'
const OJO = '#2A1F33'
const CACHETE = '#F9C3D5'
const BOCA = '#F2559A'

const RECTS = [
  [48, 0, 96, PELO],
  [36, 12, 120, PELO],
  [24, 24, 144, PELO],
  [24, 36, 24, PELO], [48, 36, 96, PIEL], [144, 36, 24, PELO],
  [24, 48, 12, PELO], [36, 48, 120, PIEL], [156, 48, 12, PELO],
  [24, 60, 12, PELO], [36, 60, 24, PIEL], [60, 60, 12, OJO], [72, 60, 48, PIEL], [120, 60, 12, OJO], [132, 60, 24, PIEL], [156, 60, 12, PELO],
  [24, 72, 12, PELO], [36, 72, 12, PIEL], [48, 72, 12, CACHETE], [60, 72, 72, PIEL], [132, 72, 12, CACHETE], [144, 72, 12, PIEL], [156, 72, 12, PELO],
  [24, 84, 12, PELO], [36, 84, 48, PIEL], [84, 84, 24, BOCA], [108, 84, 48, PIEL], [156, 84, 12, PELO],
  [24, 96, 24, PELO], [48, 96, 96, PIEL], [144, 96, 24, PELO],
  [12, 108, 48, PELO], [60, 108, 72, PIEL], [132, 108, 48, PELO],
  [12, 120, 36, PELO], [48, 120, 96, REMERA], [144, 120, 36, PELO],
  [12, 132, 24, PELO], [36, 132, 120, REMERA], [156, 132, 24, PELO],
  [12, 144, 24, PELO], [36, 144, 120, REMERA], [156, 144, 24, PELO],
  [24, 156, 12, PELO], [36, 156, 120, REMERA], [156, 156, 12, PELO],
  [36, 168, 120, REMERA],
  [36, 180, 120, REMERA],
]

export default function Avatar() {
  return (
    <svg
      className="avatar"
      width="192"
      height="192"
      viewBox="0 0 192 192"
      fill="none"
      shapeRendering="crispEdges"
      aria-label="avatar de juli"
    >
      {RECTS.map(([x, y, w, fill], i) => (
        <rect key={i} x={x} y={y} width={w} height="12" fill={fill} />
      ))}
    </svg>
  )
}
