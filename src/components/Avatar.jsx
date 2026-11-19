// Avatar pixel art dibujado con un mapa de letras (cada letra = 1 pixel)
const COLORS = {
  H: '#56352a', // pelo
  S: '#f0d5bc', // piel
  T: '#9edcd4', // remera
  E: '#2a2035', // ojos
  M: '#e5679d', // boca
  C: '#f0c4d8', // cachetes
}

const MAP = [
  '...HHHHHHHHHH...',
  '..HHHHHHHHHHHH..',
  '.HHHHHHHHHHHHHH.',
  '.HHSSSSSSSSSSHH.',
  '.HHSSESSSSESSHH.',
  '.HHSCSSSSSSCSHH.',
  '.HHSSSSMMSSSSHH.',
  '.HHSSSSSSSSSSHH.',
  'HHHTTTTTTTTTTHHH',
  'HHHTTTTTTTTTTHHH',
  'HHHTTTTTTTTTTHHH',
  '...TTTTTTTTTT...',
  '...TTTTTTTTTT...',
]

export default function Avatar() {
  const rects = []
  MAP.forEach((row, y) =>
    [...row].forEach((c, x) => {
      if (c !== '.') rects.push(<rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill={COLORS[c]} />)
    })
  )
  return (
    <svg className="avatar" viewBox="0 0 16 13" shapeRendering="crispEdges" aria-label="avatar de juli">
      {rects}
    </svg>
  )
}
