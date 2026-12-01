export const profile = {
  fullName: 'Piero Mateo Rosado',
  brand: 'PM.',
  heroName: ['Piero', 'Mateo'],
  age: 24,
  role: 'Desarrollador full stack en formación',
  tagline: 'Desarrollador full stack',
  location: 'Lima, Perú',
  availability: 'Disponible para prácticas y proyectos',

  email: 'pieromateo170502@gmail.com',
  github: 'https://github.com/PieroMateo',
  linkedin: 'https://www.linkedin.com/in/pieromateo1705',
  cv: '/cv-piero-mateo.pdf',

  photos: {
    color: {
      src: '/images/piero-retrato.webp',
      alt: 'Piero Mateo sonriendo con los brazos cruzados, con camisa celeste de manga corta',
    },
    bw: {
      src: '/images/piero-retrato-bn.webp',
      alt: 'Piero Mateo en blanco y negro, sonriendo con los brazos cruzados',
    },
  },

  heroText:
    'Hago páginas web y sistemas a medida para negocios y empresas.',

  contactText: 'Busco prácticas de desarrollo full stack en Lima. Si tienes un puesto o un proyecto, escríbeme.',

  aboutWord: 'dev.',
  aboutText:
    'Ayudo a negocios y empresas a digitalizar sus operaciones con páginas web y sistemas a medida, desde ordenar sus datos hasta una interfaz fácil de usar. Estoy en el último ciclo de Ingeniería de Software en ISIL y egreso en diciembre, así que busco sumarme a un equipo como practicante y sigo tomando proyectos por encargo.',

  // `count` marca los valores que se animan como contador
  aboutFacts: [
    { label: 'Edad', value: '24', count: 24 },
    { label: 'Egreso', value: 'dic. 2026' },
    { label: 'Disponible para', value: 'Prácticas y proyectos' },
  ],

  /*
   * Trayectoria en 5 capítulos: qué aprendí en cada etapa y qué salió de ahí.
   * `period` va en el riel y `stage` sobre la plataforma de la escena.
   * Cada marca es un enlace interno (`to`), un archivo o enlace externo (`href`),
   * o un dato con detalle al pasar el mouse (`hint`).
   */
  timeline: [
    {
      period: '2023–24',
      stage: '2023–24',
      title: 'Primeros programas',
      text: 'Aprendí a programar desde cero: lógica, objetos, bases de datos y web. Mis primeras aplicaciones fueron una calculadora y un CRUD en consola.',
      marks: [],
    },
    {
      period: '2025',
      stage: '2025',
      title: 'Datos, pruebas y móvil',
      text: 'Diseñé bases de datos más complejas, aprendí a probar software antes de entregarlo e hice aplicaciones para iPhone y Android.',
      marks: [
        {
          label: 'Certificación en Tecnologías de Desarrollo de Software (864 h)',
          href: '/images/certificados/cert-isil.webp',
        },
      ],
    },
    {
      period: '2026-1',
      stage: '2026-1',
      title: 'Integración, nube y seguridad',
      text: 'Aprendí a integrar aplicaciones, desplegar en la nube y proteger sistemas. De esos cursos salieron dos de mis proyectos.',
      marks: [
        { label: 'Seguros Avanza', to: '/proyectos/polizas' },
        { label: 'Microservicios Hasamy', to: '/proyectos/microservicios' },
        { label: 'Tech Challenge Lozamora', href: '/images/certificados/diploma-lozamora.webp' },
      ],
    },
    {
      period: '2026-2',
      stage: '2026-2',
      title: 'Proyectos completos',
      text: 'Desarrollo como full stack el inventario de Santa Patricia, una panadería y minimarket, y construí una aplicación de ventas con Spring Boot.',
      marks: [
        { label: 'Santa Patricia', to: '/proyectos/santa-patricia' },
        { label: 'CiberElectrik', to: '/proyectos/ciberelectrik' },
        {
          label: '2 certificaciones en curso',
          hint: [
            'Análisis y Diseño de Sistemas de Información: 75 %',
            'Despliegue y Calidad de Sistemas de Información: 79 %',
          ],
        },
      ],
    },
    {
      period: 'Dic. 2026',
      stage: '2026',
      title: 'Egreso',
      text: 'Termino Ingeniería de Software y busco prácticas como desarrollador full stack en Lima.',
      marks: [{ label: 'Descargar CV', href: '/cv-piero-mateo.pdf', download: true }],
    },
  ],
}

// Menú principal. 'desktopOnly': en móvil la cápsula no tiene sitio para los seis
export const navLinks = [
  { id: 'intro', label: 'Inicio' },
  { id: 'sobre-mi', label: 'Sobre mí' },
  { id: 'trayectoria', label: 'Trayectoria', desktopOnly: true },
  { id: 'stack', label: 'Stack' },
  { id: 'proyectos', label: 'Proyectos' },
  { id: 'contacto', label: 'Contacto' },
]
