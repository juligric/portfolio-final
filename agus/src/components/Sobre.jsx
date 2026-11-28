import { useEffect } from 'react'
import { modalSobre as m } from '../medidas.js'
import { useCierre } from './useCierre.js'
import './fotos.css' // el fondo oscuro es el mismo que el de las fotos
import './sobre.css'

const MAIL = 'soyagustinaromano@gmail.com' // el mail de la carta (al tocarlo se abre el correo)

// Pantalla del sobre ("escribime"): el sobre se abre y sale la carta de adentro
export default function Sobre({ onCerrar }) {
  const { cerrando, cerrar } = useCierre(onCerrar)

  // Esc cierra
  useEffect(() => {
    const teclear = (e) => e.key === 'Escape' && cerrar()
    window.addEventListener('keydown', teclear)
    return () => window.removeEventListener('keydown', teclear)
  }, [cerrando])

  // La carta arranca adentro del sobre y sube hasta m.carta.y
  const cartaX = (m.sobre.ancho - m.carta.ancho) / 2
  const cartaY = m.carta.y - m.sobre.y
  const adentro = 60 - cartaY // cuánto baja para quedar guardada (con la punta apenas asomada)

  return (
    <div className={`fotos-fondo${cerrando ? ' cerrando' : ''}`} onClick={() => cerrar()}>
      <div
        className="sobre-abierto"
        style={{ left: m.sobre.x, top: m.sobre.y, width: m.sobre.ancho, height: m.sobre.alto, '--adentro': `${adentro}px` }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sobre-atras" />
        <div className="sobre-solapa" style={{ height: m.sobre.alto * 0.62 }} />

        {/* Recorte: lo que baja más allá del fondo del sobre no se ve */}
        <div className="carta-recorte" style={{ top: cartaY - 20 }}>
          <div className="carta" style={{ left: cartaX, top: 20, width: m.carta.ancho, height: m.carta.alto }}>
            <p className="carta-hola">¡Hola!</p>
            <p className="carta-texto">Si llegaste hasta acá, ya sabés bastante de mí. Me encantaría que me escribas.</p>
            <a className="carta-mail" href={MAIL.includes('@') ? `mailto:${MAIL}` : undefined}>{MAIL}</a>
            <p className="carta-firma">Agus</p>
          </div>
        </div>

        <div className="sobre-frente" />
      </div>
    </div>
  )
}
