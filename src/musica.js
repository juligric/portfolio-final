// La música del botón "dale play".
// Pegá acá el link de la canción, disco o artista de Spotify o YouTube, por ejemplo:
//   'https://open.spotify.com/track/....'   o   'https://youtu.be/....'
// Mientras esté vacío, "dale play" abre la búsqueda de Silvestre y la Naranja en Spotify.
export const MUSICA = ''

export const BUSQUEDA = 'https://open.spotify.com/search/Silvestre%20y%20la%20Naranja'

// Convierte un link común en el link del reproductor para incrustar (o null si no se reconoce)
export function aEmbed(url) {
  if (!url) return null
  if (url.includes('open.spotify.com')) return url.replace('open.spotify.com/', 'open.spotify.com/embed/').split('?')[0]
  const yt = url.match(/(?:youtu\.be\/|v=)([\w-]{11})/)
  if (yt) return `https://www.youtube.com/embed/${yt[1]}?autoplay=1`
  return null
}
