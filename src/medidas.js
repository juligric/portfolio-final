// MEDIDAS de las ventanas. Todo en unidades de 1440 x 900.
// x / y = posición (esquina de arriba a la izquierda)
// ancho / alto = tamaño de la ventana

export const sobreMi = {
  ventana: { x: 270, y: 72, ancho: 680, alto: 700 },
  margenInterno: 34,       // espacio entre el borde y el texto
  saludo: { tamano: 34 },  // "> hola! soy juli gric_"
  texto: { tamano: 26, interlineado: 1.12 },
}

export const fotos = {
  ventana: { x: 895, y: 155, ancho: 480, alto: 580 },
  polaroid: { ancho: 190, alto: 220 },
  margenInterno: 16,
  separacion: 16,
}

// Fuentes y colores (para cambiarlos fácil)
export const estilo = {
  fuenteTitulo: "'Pixelify Sans', monospace",
  fuenteTexto: "'VT323', monospace",
  rosa: '#F2559A',
  tinta: '#2A1F33',
  crema: '#F4ECDD',
}
