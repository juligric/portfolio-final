// CONTENIDO de los proyectos (textos, colores y botones).
// Para completar más adelante:
//   imagenes: ['/proyectos/darito-1.png']   -> fotos/capturas (guardalas en public/proyectos/)
//   video:    '/proyectos/darito.mp4'       -> archivo de video (.mp4)
//   botones:  { texto: 'GitHub', url: 'https://...' } -> link del botón (vacío = el botón no hace nada)
//             { texto: 'Ver video', video: true }    -> el botón muestra el video del proyecto
//
// icono = nombre del archivo en public/icons (sin .svg)
// barra = [color izquierda, color derecha] de la barra de título
// tags: [texto, color]  (colores: amarillo, rosa, celeste, blanco)
// alto = alto de la ventana (sale de la imagen de referencia)

export const PROYECTOS = [
  {
    id: 'laika', nombre: 'LAIKA', titulo: 'LAIKA.exe - rescate', icono: 'laika', alto: 725,
    barra: ['#86DCD2', '#2B3FA8'], sombra: '#FFD43B', colorMedia: '#F9D55B', textoMedia: '[ VIDEO DEL ROBOT ]',
    subtitulo: 'robot-perro de rescate para derrumbes',
    tags: [['líder de IA', 'rosa'], ['equipo de 5', 'amarillo'], ['YOLOv8', 'celeste'], ['LiDAR', 'celeste'], ['cámara térmica', 'celeste']],
    puntos: [
      'Detección de víctimas con YOLOv8 y cámara térmica filtrada para que solo detecte la temperatura del cuerpo humano.',
      'Mapas 2D del terreno armados con el LiDAR.',
      'Plan de marketing: mercado, competencia, FODA y Business Model Canvas.',
      'Contacto validado con Magen David Adom.',
      'La nota llegó a Clarín.',
    ],
    botones: [{ texto: 'Ver video', video: true }, { texto: 'GitHub', url: 'https://github.com/juligric/LAIKA_PORTAL' }, { texto: 'Nota en Clarín', url: 'https://www.clarin.com/sociedad/chicos-17-anos-crearon-robot-forma-perro-puede-salvar-vidas-incendios-derrumbes_0_sQnX5VxAhc.html' }],
    video: '/proyectos/laika.mp4', imagenes: ['/proyectos/laika-1.jpg', '/proyectos/laika-2.jpg'],
  },
  {
    id: 'mouse', nombre: 'Mouse con los dedos', titulo: 'Mouse con los dedos', icono: 'hobbies', alto: 645,
    barra: ['#86DCD2', '#2B3FA8'], sombra: '#E0568F', colorMedia: '#D2EBE7', textoMedia: '[ VIDEO / CAPTURAS ]',
    subtitulo: 'manejás la Mac con la mano frente a la cámara',
    tags: [['MediaPipe', 'rosa'], ['OpenCV', 'celeste'], ['Python', 'amarillo'], ['gestos', 'blanco']],
    puntos: [
      'Movés el cursor con el dedo índice.',
      'Hacés clic y doble clic con pellizcos.',
      'Cambiás de escritorio deslizando la mano abierta.',
    ],
    botones: [{ texto: 'Ver video', url: '' }],
    video: '', imagenes: [],
  },
  {
    id: 'tennis', nombre: 'Tennis VR', titulo: 'Tennis VR - Unity', icono: 'hobbies', alto: 611,
    barra: ['#86DCD2', '#F9D55B'], sombra: '#E0568F', colorMedia: '#9BD9D2', textoMedia: '[ VIDEO / CAPTURAS ]',
    subtitulo: 'entrenamiento de tenis en realidad virtual',
    tags: [['Unity', 'amarillo'], ['VR', 'rosa'], ['C#', 'blanco']],
    puntos: [
      'Juego en realidad virtual que simula un entrenamiento de tenis.',
      'Programado en Unity.',
    ],
    botones: [{ texto: 'GitHub', url: 'https://github.com/juligric/tenisposta' }],
    video: '', imagenes: ['/proyectos/tennis-1.jpg', '/proyectos/tennis-2.jpg', '/proyectos/tennis-3.jpg'],
  },
  {
    id: 'planify', nombre: 'Planify', titulo: 'Planify - el plan perfecto', icono: 'titulos', alto: 615,
    barra: ['#FFD43B', '#E5608F'], sombra: '#1E3AB0', colorMedia: '#F9D55B', textoMedia: '[ VIDEO / CAPTURAS ]',
    subtitulo: 'tu plan perfecto, según vos y tus amigos',
    tags: [['web', 'celeste'], ['la hizo a los 15', 'rosa'], ['planes', 'blanco']],
    puntos: [
      'Web que te genera el plan perfecto para hacer según tus gustos y los de tus amigos.',
      'La programó a los 15 años.',
    ],
    botones: [{ texto: 'GitHub', url: 'https://github.com/juligric/planify' }],
    video: '', imagenes: ['/proyectos/planify-1.jpg', '/proyectos/planify-2.jpg'],
  },
  {
    id: 'darito', nombre: 'Darito', titulo: 'Darito.exe - hackathon', icono: 'proyectos', alto: 686,
    barra: ['#E8567F', '#F28F43'], sombra: '#FFD43B', colorMedia: '#F0C4D4', textoMedia: '[ VIDEO / CAPTURAS ]',
    subtitulo: 'app educativa con IA hecha en una hackathon',
    tags: [['hackathon', 'amarillo'], ['IA', 'rosa'], ['educación', 'celeste'], ['pitch', 'celeste']],
    puntos: [
      'El alumno le enseña a Darito, un personaje de IA que no sabe nada. Aprender enseñando.',
      'Pensada para que los chicos repasen explicando con sus palabras.',
      'Incluye pitch deck y prototipo funcional.',
    ],
    botones: [{ texto: 'Ver prototipo', url: 'https://hakaton-gray-zeta.vercel.app/' }],
    video: '', imagenes: ['/proyectos/darito-1.jpg'],
  },
  {
    id: 'juegos', nombre: 'Juegos de dibujo', titulo: 'Juegos de dibujo - para chicos', icono: 'titulos', alto: 664,
    barra: ['#F2A33E', '#F7B955'], sombra: '#86DCD2', colorMedia: '#F9D55B', textoMedia: '[ VIDEO / CAPTURAS ]',
    subtitulo: 'se juegan con el dedo frente a la cámara',
    tags: [['visión por computadora', 'celeste'], ['MediaPipe', 'rosa'], ['para chicos', 'blanco']],
    puntos: [
      'Juego 1: unir los puntos y repasar letras con el dedo en el aire.',
      'Juego 2: los dibujos cobran vida y se convierten en bichitos que se mueven.',
      'No hace falta tocar la pantalla: solo la cámara.',
    ],
    botones: [{ texto: 'Ver video', url: '' }],
    video: '', imagenes: [],
  },
  {
    id: 'filtros', nombre: 'Filtros con las manos', titulo: 'Filtros con las manos', icono: 'carpeta-naranja', alto: 645,
    barra: ['#2B3FA8', '#F28F43'], sombra: '#86DCD2', colorMedia: '#E0609A', textoMedia: '[ VIDEO / CAPTURAS ]', textoClaro: true,
    subtitulo: 'abrís un portal con las dos manos',
    tags: [['OpenCV', 'celeste'], ['MediaPipe', 'rosa'], ['photobooth', 'amarillo']],
    puntos: [
      'Con las dos manos abrís un "portal" y adentro se ve el filtro.',
      '5 filtros: térmico, pixelado, bordes, negativo y blanco y negro.',
      'Photobooth: elegís el filtro, saca 3 fotos y elegís el marco deslizando el dedo.',
    ],
    botones: [{ texto: 'Ver video', video: true }, { texto: 'GitHub', url: '' }],
    video: '/proyectos/filtros.mp4', imagenes: [],
  },
  {
    id: 'belure', nombre: 'BELURE', titulo: 'BELURE - sitio web', icono: 'carpeta-azul', alto: 613,
    barra: ['#2B3FA8', '#86DCD2'], sombra: '#F28F43', colorMedia: '#FAF4EA', textoMedia: '[ CAPTURAS DEL SITIO ]',
    subtitulo: 'web para un estudio de arquitectura',
    tags: [['web', 'celeste'], ['Next.js', 'amarillo'], ['identidad de marca', 'rosa']],
    puntos: [
      'Sitio web para un estudio de arquitectura.',
      'Diseñado y programado respetando su identidad de marca.',
      'Online y funcionando.',
    ],
    botones: [{ texto: 'Visitar sitio', url: 'https://belure.vercel.app/' }],
    video: '', imagenes: ['/proyectos/belure-1.jpg', '/proyectos/belure-2.jpg'],
  },
  {
    id: 'cicd', nombre: 'CI/CD', titulo: 'CI/CD - GitHub Actions + Vercel', icono: 'terminal', alto: 612,
    barra: ['#1E2A78', '#2B3FA8'], sombra: '#86DCD2', colorMedia: '#382E48', textoMedia: '[ CAPTURA DEL PIPELINE ]', textoClaro: true,
    subtitulo: 'cada push se prueba y se publica solo',
    tags: [['GitHub Actions', 'amarillo'], ['Vercel', 'blanco'], ['DevOps', 'celeste']],
    puntos: [
      'Integración y despliegue continuo con GitHub Actions y Vercel.',
      'Cada cambio se prueba automáticamente antes de publicarse.',
    ],
    botones: [{ texto: 'Ver repo', url: 'https://github.com/juligric/Landing-cuquis' }],
    video: '', imagenes: ['/proyectos/cuquis-1.jpg', '/proyectos/cuquis-2.jpg'],
  },
  {
    id: 'assembler', nombre: 'Assembler 8086', titulo: 'Assembler 8086 - TPs', icono: 'cv-pdf', alto: 726,
    barra: ['#2A2035', '#E0B84A'], sombra: '#E0568F', colorMedia: '#FAF4EA', textoMedia: '[ CAPTURAS DEL CÓDIGO ]',
    subtitulo: 'TPs de bajo nivel (y alto nivel de paciencia)',
    tags: [['8086', 'amarillo'], ['bajo nivel', 'celeste'], ['ASCII art', 'rosa']],
    puntos: [
      'Calculadora en Assembler.',
      'Detector de palíndromos.',
      'Arte ASCII hecho a mano, registro por registro.',
    ],
    botones: [{ texto: 'Ver código', url: '' }],
    video: '', imagenes: [],
  },
  {
    id: 'bandit', nombre: 'Bandit 34/34', titulo: 'OverTheWire Bandit - 34/34', icono: 'terminal', alto: 602,
    barra: ['#5B2A86', '#D9609A'], sombra: '#FFD43B', colorMedia: '#2A2035', textoMedia: '[ CAPTURAS / WRITEUPS ]', textoClaro: true,
    subtitulo: 'wargame de Linux y seguridad, completo',
    tags: [['Linux', 'blanco'], ['seguridad', 'rosa'], ['terminal', 'celeste'], ['34/34', 'amarillo']],
    puntos: [
      'Completó los 34 niveles de OverTheWire Bandit.',
      'SSH, permisos, búsqueda de archivos, cifrados, git y mucho más.',
    ],
    botones: [{ texto: 'Ver writeups', url: '' }],
    video: '', imagenes: [],
  },
]
