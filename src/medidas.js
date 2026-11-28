// MEDIDAS del escritorio. Todo en píxeles del diseño (1534 x 972).
// x / y = esquina de arriba a la izquierda · ancho / alto = tamaño del objeto

export const escenario = { ancho: 1534, alto: 972 }

// La pantalla de fotos (se abre al tocar las polaroids)
export const modalFotos = {
  polaroid: { ancho: 405, alto: 505, y: 219 },   // la foto de arriba del montoncito
  marco: { izquierda: 22, arriba: 38, abajo: 95 }, // margen blanco alrededor de la foto
  boton: { y: 786 },                              // altura del botón "siguiente foto"
}

// El cuaderno abierto (se abre al tocar el cuaderno negro)
export const modalCuaderno = { ancho: 922, alto: 698, y: 86, margen: 20 }

// La pantalla de la pulsera (Mis sábados): la pulsera grande, la nota amarilla y los 3 pasos
export const modalPulsera = {
  pulsera: { x: 298, y: 279, ancho: 458 },
  nota: { x: 800, y: 287, ancho: 442 },
  botones: { y: 689 },
}

// La pantalla de los auriculares: los AirPods grandes, la nota lila y el botón "dale play"
export const modalAuriculares = {
  imagen: { x: 276, y: 330, ancho: 540 },
  nota: { x: 833, y: 414, ancho: 428 },
  boton: { y: 569 },
  reproductor: { y: 640 },
}

// La pantalla del billete: el billete grande (se da vuelta) y la nota de abajo
export const modalBillete = {
  billete: { x: 325, y: 262, ancho: 884, alto: 363 },
  nota: { x: 412, y: 644, ancho: 709, alto: 65 },
}

// La pantalla de la naranja: la esfera que se gira, la nota amarilla y la pista
export const modalNaranja = {
  esfera: { x: 222, y: 240, diametro: 512 },
  nota: { x: 781, y: 296, ancho: 488 },
  pista: { x: 783, y: 620, ancho: 420 },
}

// La pantalla del llavero (LAIKA): el llavero grande con la pelota y la nota gris
export const modalLlavero = {
  llavero: { x: 40, y: 90, ancho: 640, giro: -8 },
  pelota: { x: 30, y: 560, ancho: 190 },
  nota: { x: 745, y: 215, ancho: 640 },
}

// La pantalla de los stickers: la plancha (los stickers se ubican adentro, en Stickers.jsx), la nota rosa y la pista
export const modalStickers = {
  hoja: { x: 87, y: 66, ancho: 580, alto: 785 },
  nota: { x: 727, y: 297, ancho: 582 },
  pista: { x: 728, y: 586 },
}

// La pantalla de la cookie (Cuquis): la cookie grande, la nota y la pista
export const modalCookie = {
  cookie: { x: 48, y: 180, ancho: 612 },
  mordisco: 64,                          // radio de cada mordisco
  nota: { x: 715, y: 258, ancho: 583 },
  pista: { x: 718, y: 618 },
}

// La pantalla del café (el combustible): el café grande a la izquierda y la nota al lado
export const modalCafe = {
  cafe: { x: 257, y: 246, ancho: 480 },
  nota: { x: 777, y: 400, ancho: 500 },
}

// La pantalla del papel (idea descartada): la hoja arrugada abierta
export const modalPapel = { x: 367, y: 140, ancho: 800, alto: 690 }

// La pantalla del sobre (escribime): el sobre abierto abajo y la carta que sale de adentro
export const modalSobre = {
  sobre: { x: 467, y: 552, ancho: 600, alto: 400 }, // el cuerpo del sobre (la solapa abierta va arriba)
  carta: { ancho: 486, alto: 560, y: 70 },           // y = dónde queda la carta cuando ya salió
}

// La pantalla de la maceta (Rooty): la maceta grande, la nota verde, la pista y los botones
export const modalMaceta = {
  maceta: { x: 20, y: 200, diametro: 570 },
  nota: { x: 690, y: 250, ancho: 640 },
  pista: { x: 692, y: 585 },
  botones: { y: 640 },
}

// La pantalla de la cartuchera (mis herramientas): la lata abierta (tapa arriba, bandeja con lápices abajo)
export const modalCartuchera = {
  x: 462, ancho: 610,
  tapa: { y: 110, alto: 350 },
  bandeja: { y: 470, alto: 384 },
  nota: { x: 62, y: 50, ancho: 450 }, // la nota, adentro de la tapa
  lapiz: { alto: 20, x: 44, corrido: 70 }, // cada lápiz · x = dónde arrancan · corrido = cuánto sale el elegido
}

// El cartel de arriba con el nombre
export const tarjeta = { x: 498, y: 33, ancho: 540, alto: 167, giro: -1 }

// Cada objeto del escritorio es un botón (las imágenes están en public/objetos).
// El último de la lista queda arriba de los demás.
export const objetos = [
  { id: 'fotos', nombre: 'Fotos', imagen: '/objetos/fotos.png', x: 24, y: 17, ancho: 277, alto: 329 },
  { id: 'cartuchera', nombre: 'Cartuchera', imagen: '/objetos/cartuchera.png', x: 1018, y: 41, ancho: 212, alto: 259 },
  { id: 'cafe', nombre: 'Café', imagen: '/objetos/cafe.png', x: 1347, y: 293, ancho: 173, alto: 173 },
  { id: 'cookie', nombre: 'Cookie', imagen: '/objetos/cookie.png', x: 1057, y: 332, ancho: 139, alto: 142 },
  { id: 'maceta', nombre: 'Maceta', imagen: '/objetos/maceta.png', x: 1179, y: 502, ancho: 185, alto: 185 },
  { id: 'naranja', nombre: 'Naranja', imagen: '/objetos/naranja.png', x: 450, y: 293, ancho: 142, alto: 142 },
  { id: 'cuaderno', nombre: 'Cuaderno', imagen: '/objetos/cuaderno.png', x: 52, y: 382, ancho: 305, alto: 420 },
  { id: 'pulsera', nombre: 'Pulsera', imagen: '/objetos/pulsera.png', x: 210, y: 747, ancho: 136, alto: 141 },
  { id: 'llavero', nombre: 'Llavero de LAIKA', imagen: '/objetos/llavero.png', x: 644, y: 357, ancho: 184, alto: 216 },
  { id: 'pelota', nombre: 'Pelota de tenis', imagen: '/objetos/pelota.png', x: 800, y: 540, ancho: 56, alto: 57 },
  { id: 'airpods', nombre: 'AirPods', imagen: '/objetos/airpods.png', x: 375, y: 753, ancho: 157, alto: 125 },
  { id: 'billete', nombre: 'Billete', imagen: '/objetos/billete.png', x: 552, y: 774, ancho: 209, alto: 108 },
  { id: 'stickers', nombre: 'Plancha de stickers', imagen: '/objetos/stickers.png', x: 851, y: 581, ancho: 193, alto: 251 },
  { id: 'sobre', nombre: 'Sobre', imagen: '/objetos/sobre.png', x: 1098, y: 760, ancho: 200, alto: 150 },
  { id: 'papel', nombre: 'Papel', imagen: '/objetos/papel.png', x: 1393, y: 718, ancho: 103, alto: 96 },
];

// Cosas chiquitas que son solo decoración (no son botones)
export const decoracion = [
  { id: 'sticker-ovalo', imagen: '/objetos/sticker-ovalo.png', x: 709, y: 226, ancho: 52, alto: 34 },
  { id: 'sticker-manzana', imagen: '/objetos/sticker-manzana.png', x: 419, y: 483, ancho: 30, alto: 30 },
  { id: 'sticker-naranja', imagen: '/objetos/sticker-naranja.png', x: 1386, y: 499, ancho: 44, alto: 51 },
  { id: 'viruta-1', imagen: '/objetos/viruta-1.png', x: 924, y: 261, ancho: 48, alto: 49 },
  { id: 'viruta-2', imagen: '/objetos/viruta-2.png', x: 975, y: 303, ancho: 34, alto: 34 },
  { id: 'viruta-3', imagen: '/objetos/viruta-3.png', x: 517, y: 695, ancho: 23, alto: 28 },
]
