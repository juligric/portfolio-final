// MEDIDAS de las ventanas. Todo en unidades de 1440 x 900.
// x / y = posición (esquina de arriba a la izquierda)
// ancho / alto = tamaño de la ventana
// margenInterno = espacio entre el borde y el contenido

export const sobreMi = {
  ventana: { x: 270, y: 72, ancho: 680, alto: 700 },
  margenInterno: 34,
  saludo: { tamano: 34 },
  texto: { tamano: 26, interlineado: 1.12 },
}

export const fotos = {
  ventana: { x: 895, y: 155, ancho: 503, alto: 569 },
  polaroid: { ancho: 190, alto: 220 },
  margenInterno: 16,
  separacion: 16,
}

export const terminal = {
  ventana: { x: 377, y: 99, ancho: 676, alto: 692 },
  margenInterno: 18,
  texto: { tamano: 25, interlineado: 1.04 },
}

// Ventana "Proyectos" (la carpeta con los 11 íconos)
export const proyectos = {
  ventana: { x: 338, y: 110, ancho: 756, alto: 672 },
  margenInterno: 14,
  grilla: { columna: 138, fila: 140 },
  texto: { tamano: 14 },
}

// Ventana de cada proyecto (Darito, LAIKA, etc.). El alto de cada una está en proyectos.js
export const proyecto = {
  ventana: { x: 406, ancho: 620 },
  margenInterno: 22,
  media: { alto: 192 },
  titulo: { tamano: 36 },
  subtitulo: { tamano: 16 },
  texto: { tamano: 16 },
}

// Ventana "Panel de control" (lista de programas y nivel)
export const panelControl = {
  ventana: { x: 366, y: 88, ancho: 700, alto: 716 },
  margenInterno: 14,
  columnas: { icono: 36, usoCorrido: 30 }, // usoCorrido = cuánto se corre a la izquierda la columna del medio
  fila: { alto: 46 },
  cuadrito: { ancho: 20, alto: 17, separacion: 2 },
  texto: { tamano: 16 },
}

// Ventana "Photobooth" (cámara con filtros)
export const photobooth = {
  ventana: { x: 396, y: 215, ancho: 640, alto: 462 },
  margenInterno: 16,
  // La cámara ocupa todo el espacio que sobra (así se agranda al maximizar)
  miniatura: { alto: 86, separacion: 13 },  // las 3 fotos de abajo
  boton: { ancho: 176, alto: 31, separacion: 9 },  // botones de filtros
}

// Ventana "Hobbies" (2 tarjetas y un cartel amarillo)
export const hobbies = {
  ventana: { x: 386, y: 121, ancho: 660, alto: 649 },
  margenInterno: 17,
  separacion: 14,          // espacio entre las tarjetas
  titulo: { tamano: 28 },
  texto: { tamano: 17 },
  cartel: { alto: 102 },   // cartel amarillo de abajo
}

// Ventana "Patín Run" (el juego)
export const patinRun = {
  ventana: { x: 316, y: 224, ancho: 800, alto: 443 },
}

// Números del juego (para ajustar qué tan difícil es)
export const juego = {
  gravedad: 0.8,            // qué rápido cae después de saltar
  salto: 16,                // qué tan fuerte salta
  velocidadInicial: 5,      // velocidad al empezar
  velocidadMaxima: 11,      // velocidad máxima
  aceleracion: 0.0015,      // cuánto acelera con el tiempo
  puntosMariquita: 25,      // puntos por cada mariquita
}

// Ventana "Contacto" (5 filas con links)
export const contacto = {
  ventana: { x: 436, y: 283, ancho: 560, alto: 326 },
  columnaEtiqueta: 95,                   // ancho de la columna de nombres (Mail, Instagram...)
  campo: { alto: 34, separacion: 13 },   // alto de cada rectángulo y espacio entre filas
  texto: { tamano: 17 },
}

// Ventana "Buscabugs" (el juego) y sus carteles de ganaste / perdiste
export const buscabugs = {
  ventana: { x: 316, y: 168, ancho: 800, alto: 555 },
  tablero: 350,                          // tamaño del cuadrado con las celdas
  cartel: { ancho: 480, alto: 250 },     // carteles de ganaste / perdiste
}

// Ventana "CV.pdf - Visor" (hoja de muestra y botón de descarga)
export const cv = {
  ventana: { x: 451, y: 115, ancho: 530, alto: 661 },
  pagina: { ancho: 384, alto: 484 },     // la hoja blanca (y el botón de abajo tiene su mismo ancho)
}

// Ventana "Títulos" (una tarjeta por título)
export const titulos = {
  ventana: { x: 391, y: 168, ancho: 650, alto: 556 },
  columnaIcono: 100,        // ancho de la columna del ícono
  tarjetaAlto: 100,         // alto mínimo de cada tarjeta
  separacion: 30,           // espacio entre tarjetas
  titulo: { tamano: 24 },
  texto: { tamano: 15 },
}

export const estilo = {
  fuenteTitulo: "'Pixelify Sans', monospace",
  fuenteTexto: "'VT323', monospace",
  rosa: "#F2559A",
  tinta: "#2A1F33",
  crema: "#F4ECDD",
}
