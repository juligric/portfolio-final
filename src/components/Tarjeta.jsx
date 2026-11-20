import { tarjeta } from '../medidas.js'

// El cartel de papel con el nombre, pegado con cinta
export default function Tarjeta({ encontrados = 0, total = 6 }) {
  return (
    <div
      className="tarjeta"
      style={{ left: tarjeta.x, top: tarjeta.y, width: tarjeta.ancho, height: tarjeta.alto, transform: `rotate(${tarjeta.giro}deg)` }}
    >
      <span className="tarjeta-cinta" />
      <h1>Agustina Romano</h1>
      <p className="tarjeta-sub">este es mi escritorio · tocá cualquier cosa</p>
      <p className="tarjeta-contador">hay {total} corazoncitos escondidos · encontraste {encontrados}</p>
    </div>
  )
}
