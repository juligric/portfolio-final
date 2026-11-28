// Un objeto del escritorio: es un botón con la imagen del objeto adentro.
export default function Objeto({ o, onAbrir }) {
  return (
    <button
      type="button"
      className="objeto"
      style={{ left: o.x, top: o.y, width: o.ancho, height: o.alto }}
      aria-label={o.nombre}
      title={o.nombre}
      onClick={() => onAbrir(o.id)}
    >
      <img src={o.imagen} alt="" draggable="false" />
    </button>
  )
}
