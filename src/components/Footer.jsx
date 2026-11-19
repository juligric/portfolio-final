import { useEffect, useState } from 'react'
import Avatar from './Avatar.jsx'

function PixelFace() {
  return (
    <svg width="21" height="15" viewBox="0 0 21 15" shapeRendering="crispEdges" aria-hidden="true">
      <path fill="#1E3AB0" d="M2 1h4v2h2v2H5v2H3V5H1V3h1zM15 1h4v2h1v2h-2v2h-2V5h-2V3h1z" />
      <path fill="#CDEFEA" d="M5 3h11v2h2v4h-2v2H6V9H4V5h1z" />
      <path fill="#2A1F33" d="M7 6h2v2H7zm6 0h2v2h-2z" />
      <path fill="#F2559A" d="M9 9h4v2H9zM5 11h11v2H5z" />
      <path fill="#FFD43B" d="M9 13h4v2H9z" />
    </svg>
  )
}

function PixelSkate() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="15" viewBox="0 0 20 15" fill="none" shapeRendering="crispEdges" aria-hidden="true">
      <rect x="2.5" width="5" height="1.25" fill="#2A1F33" />
      <rect x="2.5" y="1.25" width="1.25" height="1.25" fill="#2A1F33" />
      <rect x="3.75" y="1.25" width="2.5" height="1.25" fill="#F2559A" />
      <rect x="6.25" y="1.25" width="1.25" height="1.25" fill="#2A1F33" />
      <rect x="2.5" y="2.5" width="1.25" height="1.25" fill="#2A1F33" />
      <rect x="3.75" y="2.5" width="2.5" height="1.25" fill="#F2559A" />
      <rect x="6.25" y="2.5" width="1.25" height="1.25" fill="#2A1F33" />
      <rect x="2.5" y="3.75" width="1.25" height="1.25" fill="#2A1F33" />
      <rect x="3.75" y="3.75" width="2.5" height="1.25" fill="#F2559A" />
      <rect x="6.25" y="3.75" width="5" height="1.25" fill="#2A1F33" />
      <rect x="2.5" y="5" width="1.25" height="1.25" fill="#2A1F33" />
      <rect x="3.75" y="5" width="6.25" height="1.25" fill="#F2559A" />
      <rect x="10" y="5" width="2.5" height="1.25" fill="#2A1F33" />
      <rect x="2.5" y="6.25" width="1.25" height="1.25" fill="#2A1F33" />
      <rect x="3.75" y="6.25" width="7.5" height="1.25" fill="#F2559A" />
      <rect x="11.25" y="6.25" width="3.75" height="1.25" fill="#2A1F33" />
      <rect x="2.5" y="7.5" width="1.25" height="1.25" fill="#2A1F33" />
      <rect x="3.75" y="7.5" width="10" height="1.25" fill="#F2559A" />
      <rect x="13.75" y="7.5" width="2.5" height="1.25" fill="#2A1F33" />
      <rect x="2.5" y="8.75" width="15" height="1.25" fill="#2A1F33" />
      <rect x="2.5" y="10" width="15" height="1.25" fill="#FFD43B" />
      <rect x="3.75" y="11.25" width="2.5" height="1.25" fill="#2A1F33" />
      <rect x="13.75" y="11.25" width="2.5" height="1.25" fill="#2A1F33" />
      <rect x="2.5" y="12.5" width="1.25" height="1.25" fill="#2A1F33" />
      <rect x="3.75" y="12.5" width="2.5" height="1.25" fill="#86DCD2" />
      <rect x="6.25" y="12.5" width="1.25" height="1.25" fill="#2A1F33" />
      <rect x="12.5" y="12.5" width="1.25" height="1.25" fill="#2A1F33" />
      <rect x="13.75" y="12.5" width="2.5" height="1.25" fill="#86DCD2" />
      <rect x="16.25" y="12.5" width="1.25" height="1.25" fill="#2A1F33" />
      <rect x="3.75" y="13.75" width="2.5" height="1.25" fill="#2A1F33" />
      <rect x="13.75" y="13.75" width="2.5" height="1.25" fill="#2A1F33" />
    </svg>
  )
}

function getTime() {
  return new Intl.DateTimeFormat('es-AR', {
    timeZone: 'America/Argentina/Buenos_Aires',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(new Date())
}

const FOOTER_PARTS = {
  bar: { x: -5.5540771484375, y: 7.5694580078125, width: '100%', height: 42, bg: '#F4ECDD' },
  home: { x: 10.316619873046875, y: -2.79583740234375, width: 116, height: 28, bg: '#F2559A', color: '#FFFFFF', fontSize: 18 },
  welcome: { x: 9.1318359375, y: -3.0460205078125, width: 110, height: 32, bg: '#eaecdd', color: '#2A1F33', fontSize: 15 },
  face: { x: -9.0277099609375, y: -2.91339111328125, width: 21, height: 15 },
  skate: { x: -12.19970703125, y: -2.2320556640625, width: 20, height: 15 },
  clock: { x: -2.2470703125, y: -3.28460693359375, width: 58, height: 20, color: '#2A1F33', fontSize: 17 },
}

export default function Footer() {
  const [time, setTime] = useState(getTime)

  useEffect(() => {
    const timer = window.setInterval(() => setTime(getTime()), 15000)
    return () => window.clearInterval(timer)
  }, [])

  return (
    <nav
      className="desktop-footer"
      aria-label="Barra inferior"
      style={{ width: FOOTER_PARTS.bar.width, height: FOOTER_PARTS.bar.height, background: FOOTER_PARTS.bar.bg, transform: `translate(${FOOTER_PARTS.bar.x}px, ${FOOTER_PARTS.bar.y}px)` }}
    >
      <div className="footer-tabs">
        <button className="footer-home" type="button" style={{ width: FOOTER_PARTS.home.width, height: FOOTER_PARTS.home.height, background: FOOTER_PARTS.home.bg, color: FOOTER_PARTS.home.color, fontSize: FOOTER_PARTS.home.fontSize, transform: `translate(${FOOTER_PARTS.home.x}px, ${FOOTER_PARTS.home.y}px)` }}>
          <Avatar />
          <span>Inicio</span>
        </button>
        <button className="footer-welcome" type="button" style={{ width: FOOTER_PARTS.welcome.width, height: FOOTER_PARTS.welcome.height, background: FOOTER_PARTS.welcome.bg, color: FOOTER_PARTS.welcome.color, fontSize: FOOTER_PARTS.welcome.fontSize, transform: `translate(${FOOTER_PARTS.welcome.x}px, ${FOOTER_PARTS.welcome.y}px)` }}>Bienvenida</button>
      </div>
      <div className="footer-tray">
        <span style={{ width: FOOTER_PARTS.face.width, height: FOOTER_PARTS.face.height, transform: `translate(${FOOTER_PARTS.face.x}px, ${FOOTER_PARTS.face.y}px)` }}><PixelFace /></span>
        <span style={{ width: FOOTER_PARTS.skate.width, height: FOOTER_PARTS.skate.height, transform: `translate(${FOOTER_PARTS.skate.x}px, ${FOOTER_PARTS.skate.y}px)` }}><PixelSkate /></span>
        <time className="footer-clock" style={{ width: FOOTER_PARTS.clock.width, height: FOOTER_PARTS.clock.height, color: FOOTER_PARTS.clock.color, fontSize: FOOTER_PARTS.clock.fontSize, transform: `translate(${FOOTER_PARTS.clock.x}px, ${FOOTER_PARTS.clock.y}px)` }}>{time}</time>
      </div>
    </nav>
  )
}
