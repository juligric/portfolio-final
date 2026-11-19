import Loading from './components/Loading.jsx'

// REFERENCIA: imagen del diseño encima con poca opacidad. Para sacarla,
// borrá el <img> de abajo (y public/referencia.png cuando ya no la uses).
export default function App() {
  // agregando ?ref=0 a la URL se oculta la referencia (sirve para comparar)
  const mostrarRef = !window.location.search.includes('ref=0')
  return (
    <>
      <Loading />
      {mostrarRef && (
      <img
        src="/referencia.png"
        alt=""
        style={{
          position: 'fixed',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'fill',
          opacity: 0,
          pointerEvents: 'none',
          zIndex: 999,
        }}
      />
      )}
    </>
  )
}
