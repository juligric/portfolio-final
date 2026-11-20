// Por ahora los objetos no hacen nada al tocarlos.
// Cada uno va a abrir su propia pantalla (una rama de Git por objeto).
export function avisar(objeto) {
  console.log('tocaste:', objeto.nombre)
}
