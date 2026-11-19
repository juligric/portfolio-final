import { juego as J } from './medidas.js'

// JUEGO "Patín Run": como el dinosaurio de Chrome sin conexión.
// Se dibuja todo en un canvas de 780 x 360. Los números del juego
// (gravedad, salto, velocidad) están en medidas.js.

const W = 780
const H = 360
const SUELO = 322 // altura de la línea del piso
const TINTA = '#2A1F33'
const CELDA = 5 // tamaño de cada "pixel" de los dibujos

// Dibujos en pixel art: cada letra es un color, el punto es vacío
const CONO = [
  '....KK....',
  '...KOOK...',
  '...KWWK...',
  '..KOOOOK..',
  '..KWWWWK..',
  '.KOOOOOOK.',
  'KKKKKKKKKK',
]
const MARIQUITA = [
  '.KKKKK.',
  'KPPKPPK',
  'KPKKKPK',
  'KPPKPPK',
  '.KKKKK.',
]
const FLOR = [
  '..X..',
  '.XXX.',
  'XXYXX',
  '.XXX.',
  '..X..',
]
const COLORES = { K: TINTA, O: '#F28F43', W: '#FFFFFF', P: '#E0609A', Y: '#F9D55B' }

const JUGADORA = { ancho: 80, alto: 105 } // el SVG de la patinadora, a escala
const azar = (a, b) => a + Math.random() * (b - a)

function dibujarSprite(ctx, filas, x, y, celda, colorX) {
  filas.forEach((fila, j) => {
    ;[...fila].forEach((letra, i) => {
      if (letra === '.') return
      ctx.fillStyle = letra === 'X' ? colorX : COLORES[letra]
      ctx.fillRect(Math.round(x + i * celda), Math.round(y + j * celda), celda, celda)
    })
  })
}

function leerRecord() {
  try { return Number(localStorage.getItem('patin-run-record')) || 420 } catch { return 420 }
}
function guardarRecord(n) {
  try { localStorage.setItem('patin-run-record', String(n)) } catch { /* sin guardar */ }
}

export function crearJuego(canvas) {
  const ctx = canvas.getContext('2d')
  ctx.imageSmoothingEnabled = false
  const imagenJugadora = new Image()
  imagenJugadora.src = '/avatares/patinadora.svg'

  let estado = 'espera' // espera | jugando | fin
  let record = leerRecord()
  let puntos = 0
  let velocidad = J.velocidadInicial
  let jugador, conos, mariquitas, flores, rayitas
  let faltaCono, faltaMariquita
  let tFin = 0
  let anterior = 0
  let cuadro = 0

  // Escena de la pantalla de inicio (como en el diseño)
  function escenaInicial() {
    jugador = { x: 84, y: SUELO - JUGADORA.alto, vy: 0 }
    conos = [{ x: 289 }, { x: 508 }, { x: 571 }]
    mariquitas = [{ x: 384, y: 174 }, { x: 723, y: 270 }]
    flores = [
      { x: 105, y: 80, color: '#E0609A' }, { x: 340, y: 60, color: '#9BD9D2' },
      { x: 640, y: 120, color: '#F28F43' }, { x: 515, y: 140, color: '#F0C4D4' },
    ]
    rayitas = Array.from({ length: 12 }, (_, i) => ({ x: i * 68 + azar(0, 40), y: SUELO + azar(12, 34), largo: azar(8, 26) }))
  }
  escenaInicial()

  function empezar() {
    estado = 'jugando'
    puntos = 0
    velocidad = J.velocidadInicial
    jugador = { x: 84, y: SUELO - JUGADORA.alto, vy: 0 }
    conos = []
    mariquitas = []
    faltaCono = 450
    faltaMariquita = 300
  }

  function saltar() {
    if (jugador.y >= SUELO - JUGADORA.alto) jugador.vy = -J.salto
  }

  // Lo llama el teclado (espacio) o un clic
  function accion(repetida = false) {
    if (estado === 'espera') { empezar(); saltar() }
    else if (estado === 'jugando') saltar()
    else if (!repetida && Date.now() - tFin > 400) empezar()
  }

  function chocan(a, b) {
    return a.x < b.x + b.ancho && a.x + a.ancho > b.x && a.y < b.y + b.alto && a.y + a.alto > b.y
  }

  function actualizar(f) {
    // Fondo: flores y rayitas del piso se mueven siempre (más lento si no se juega)
    const v = estado === 'jugando' ? velocidad : 1.5
    flores.forEach((fl) => { fl.x -= v * 0.15 * f; if (fl.x < -40) { fl.x = W + 20; fl.y = azar(50, 170) } })
    rayitas.forEach((r) => { r.x -= v * f; if (r.x + r.largo < 0) { r.x = W + azar(0, 40); r.y = SUELO + azar(12, 34); r.largo = azar(8, 26) } })
    if (estado !== 'jugando') return

    // Jugadora
    jugador.vy += J.gravedad * f
    jugador.y += jugador.vy * f
    if (jugador.y >= SUELO - JUGADORA.alto) { jugador.y = SUELO - JUGADORA.alto; jugador.vy = 0 }

    // Avance de todo
    conos.forEach((c) => { c.x -= velocidad * f })
    mariquitas.forEach((m) => { m.x -= velocidad * f })
    conos = conos.filter((c) => c.x > -60)
    mariquitas = mariquitas.filter((m) => m.x > -60 && !m.agarrada)

    // Aparecen conos (a veces de a 2) y mariquitas
    faltaCono -= velocidad * f
    if (faltaCono <= 0) {
      conos.push({ x: W + 20 })
      if (Math.random() < 0.35) conos.push({ x: W + 20 + 62 })
      faltaCono = azar(320, 560) + velocidad * 22
    }
    faltaMariquita -= velocidad * f
    if (faltaMariquita <= 0) {
      mariquitas.push({ x: W + 20, y: [SUELO - 60, SUELO - 140, SUELO - 175][Math.floor(Math.random() * 3)] })
      faltaMariquita = azar(380, 800)
    }

    // Choques (las cajas son un poco más chicas que el dibujo, para que sea justo)
    const caja = { x: jugador.x + 16, y: jugador.y + 8, ancho: JUGADORA.ancho - 32, alto: JUGADORA.alto - 8 }
    if (conos.some((c) => chocan(caja, { x: c.x + 6, y: SUELO - 7 * CELDA + 4, ancho: 10 * CELDA - 12, alto: 7 * CELDA - 4 }))) {
      estado = 'fin'
      tFin = Date.now()
      const total = Math.floor(puntos)
      if (total > record) { record = total; guardarRecord(total) }
    }
    mariquitas.forEach((m) => {
      if (chocan(caja, { x: m.x, y: m.y, ancho: 7 * CELDA, alto: 5 * CELDA })) { m.agarrada = true; puntos += J.puntosMariquita }
    })

    puntos += 0.04 * velocidad * f
    velocidad = Math.min(J.velocidadMaxima, velocidad + J.aceleracion * f)
  }

  function texto(t, x, y, tamano, color, fuente = "'Pixelify Sans'", peso = 700, alinear = 'center') {
    ctx.font = `${peso} ${tamano}px ${fuente}, monospace`
    ctx.fillStyle = color
    ctx.textAlign = alinear
    ctx.fillText(t, x, y)
  }

  function dibujar() {
    ctx.fillStyle = '#fff'
    ctx.fillRect(0, 0, W, H)

    flores.forEach((fl) => dibujarSprite(ctx, FLOR, fl.x, fl.y, 6, fl.color))

    // Puntaje arriba a la derecha
    const cinco = (n) => String(Math.floor(n)).padStart(5, '0')
    texto(`HI ${cinco(record)}   ${cinco(puntos)}`, W - 20, 48, 26, TINTA, "'Pixelify Sans'", 700, 'right')

    // Piso
    ctx.fillStyle = TINTA
    ctx.fillRect(0, SUELO, W, 3)
    rayitas.forEach((r) => ctx.fillRect(Math.round(r.x), Math.round(r.y), Math.round(r.largo), 3))

    conos.forEach((c) => dibujarSprite(ctx, CONO, c.x, SUELO - 7 * CELDA + 3, CELDA))
    mariquitas.forEach((m) => dibujarSprite(ctx, MARIQUITA, m.x, m.y, CELDA))
    if (imagenJugadora.complete) {
      ctx.drawImage(imagenJugadora, Math.round(jugador.x), Math.round(jugador.y), JUGADORA.ancho, JUGADORA.alto)
    }

    if (estado === 'espera') {
      texto('presioná ESPACIO para saltar y', W / 2, 135, 30, '#8A7D6B', "'VT323'", 400)
      texto('conseguí las mariquitas', W / 2, 172, 30, '#8A7D6B', "'VT323'", 400)
    }
    if (estado === 'fin') {
      texto('GAME OVER', W / 2, 135, 40, TINTA)
      texto('presioná ESPACIO para reintentar', W / 2, 172, 28, '#8A7D6B', "'VT323'", 400)
    }
  }

  function bucle(t) {
    const f = Math.min((t - anterior) / 16.67, 3) // 1 = un cuadro a 60 fps
    anterior = t
    actualizar(f || 1)
    dibujar()
    cuadro = requestAnimationFrame(bucle)
  }
  cuadro = requestAnimationFrame((t) => { anterior = t; bucle(t) })

  return { accion, parar: () => cancelAnimationFrame(cuadro) }
}
