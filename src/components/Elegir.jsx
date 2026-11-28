import './elegir.css'

// Primera pantalla: elegís qué portfolio ver.
// Cada mitad está vestida como su portfolio: Juli (ventana retro) y Agus (escritorio verde).
export default function Elegir({ onJuli }) {
  return (
    <main className="elegir">
      <h1 className="elegir-pregunta">
        <span className="elegir-pixel">¿qué portfolio</span> <span className="elegir-mano">querés ver?</span>
      </h1>

      <button type="button" className="elegir-lado elegir-juli" onClick={onJuli}>
        <div className="juli-ventana">
          <div className="juli-barra">
            <span>portfolio.exe</span>
            <span className="juli-botones"><i /><i /><i /></span>
          </div>
          <div className="juli-cuerpo">
            <p className="juli-nombre">Julieta<br />Gric</p>
            <span className="juli-entrar">entrar ▸</span>
          </div>
        </div>
      </button>

      <a className="elegir-lado elegir-agus" href="/agus/">
        <div className="agus-tarjeta">
          <span className="agus-cinta" />
          <p className="agus-nombre">Agustina Romano</p>
          <p className="agus-sub">este es mi escritorio · pasá</p>
        </div>
      </a>
    </main>
  )
}
