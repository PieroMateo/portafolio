/*
 * Cada captura con `pending: true` es un espacio reservado:
 * basta con poner la imagen en public/images, completar `src` y quitar `pending`.
 * `cover` (opcional) es un recorte enfocado de la captura para las portadas pequeñas (perilla y lista móvil);
 * la página de detalle usa siempre `src`, la captura completa.
 * Panel de la perilla: `title` (nombre corto en dos partes; la segunda va con contorno), `tagline` (una línea),
 * `tags` (rol, contexto y año; la primera se resalta), `highlights` (tres logros cortos) y
 * `metrics` (cifras verificables; se muestran solo si hay al menos dos).
 * `repo: null` significa que el proyecto aún no tiene repositorio público: se oculta el botón de GitHub.
 */
export const projects = [
  {
    slug: 'santa-patricia',
    number: '01',
    name: 'Sistema de Inventario Santa Patricia',
    title: ['Santa ', 'Patricia'],
    tagline: 'Sistema de inventario para panadería, pastelería y minimarket.',
    tags: ['Full stack', 'Proyecto en equipo para empresa', '2026'],
    highlights: [
      'Sigue cada producto del almacén a la vitrina, con recetas y órdenes de producción.',
      'Inicio de sesión por roles con JWT y contraseñas cifradas con BCrypt.',
      'API REST en Java conectada a React, con MySQL detrás.',
    ],
    metrics: [
      { value: '139', label: 'Pruebas JUnit' },
      { value: '4', label: 'Roles' },
      { value: '13', label: 'Historias' },
    ],
    type: 'Aplicación web en Java y React',
    stack: ['Java', 'Servlets', 'React', 'TypeScript', 'MySQL', 'JWT'],
    summary:
      'Sistema web de inventario para una panadería, pastelería y minimarket, que sigue cada producto desde que llega la mercadería hasta que sale a la vitrina. El backend usa Java con Servlets sobre GlassFish, el frontend React con TypeScript y Tailwind, y los datos están en MySQL. Maneja recetas del taller, órdenes de producción, mermas, kárdex, alertas de stock y un panel de control.',
    problem:
      'Un negocio que produce lo que vende necesita saber cuánto insumo sale del almacén, cuánto se produce en el taller y cuánto se pierde, para no quedarse sin stock ni dejar que los productos venzan.',
    contributions: [
      'Trabajé como desarrollador full stack del equipo, en el backend en capas (Servlet, Service, DAO) con JDBC sobre MySQL y el frontend en React, conectados por una API REST en JSON.',
      'Implementé el inicio de sesión por roles con tokens JWT, contraseñas cifradas con BCrypt y bloqueo de la cuenta tras cinco intentos fallidos.',
      'Construí los módulos de recepción de mercadería, recetas, órdenes de producción, mermas y kárdex, cubiertos por 139 pruebas automáticas con JUnit.',
    ],
    repo: null,
    shots: [
      {
        src: '/images/sp-carta.webp',
        cover: '/images/sp-carta-foco.webp',
        alt: 'Pantalla de carta y recetas de Santa Patricia con platos, stock disponible y filtros por categoría',
        caption: 'Carta y recetas con el stock disponible de cada plato',
        url: 'santapatricia/carta',
      },
      {
        src: '/images/sp-inventario.webp',
        cover: '/images/sp-inventario-foco.webp',
        alt: 'Inventario central de Santa Patricia con productos por área, estados de stock y listas de reposición y vencimientos',
        caption: 'Inventario por área, con lo que hay que reponer y lo que vence primero',
        url: 'santapatricia/inventario',
      },
      {
        src: '/images/sp-panel.webp',
        cover: '/images/sp-panel-foco.webp',
        alt: 'Panel de control de Santa Patricia con indicadores de stock y el pronóstico de ventas por producto',
        caption: 'Panel de control con indicadores y pronóstico de ventas',
        url: 'santapatricia/panel',
      },
      {
        src: '/images/sp-produccion.webp',
        cover: '/images/sp-produccion-foco.webp',
        alt: 'Módulo de producción de Santa Patricia con órdenes del taller pendientes, en proceso y completadas',
        caption: 'Órdenes de producción del taller, de pendientes a completadas',
        url: 'santapatricia/produccion',
      },
      {
        src: '/images/sp-ventas.webp',
        cover: '/images/sp-ventas-foco.webp',
        alt: 'Pantalla para registrar lo vendido en Santa Patricia con los platos de la carta y las últimas salidas',
        caption: 'Registro de lo vendido desde la carta',
        url: 'santapatricia/ventas',
      },
      {
        src: '/images/sp-login.webp',
        cover: '/images/sp-login-foco.webp',
        alt: 'Inicio de sesión de Santa Patricia con selección de área de trabajo, sede y turno',
        caption: 'Inicio de turno por área, sede y horario',
        url: 'santapatricia/login',
      },
    ],
  },
  {
    slug: 'polizas',
    number: '02',
    name: 'Sistema de Gestión de Pólizas Vehiculares',
    title: ['Seguros ', 'Avanza'],
    tagline: 'Gestión de pólizas vehiculares para una aseguradora ficticia.',
    tags: ['Proyecto académico', '2026'],
    highlights: [
      'Base de datos en SQL Server con procedimientos almacenados, vistas y restricciones.',
      'Aplicación separada en presentación, lógica de negocio y acceso a datos.',
      'Formularios para registrar y consultar autos, clientes y pólizas.',
    ],
    type: 'Aplicación de escritorio en .NET',
    stack: ['C#', '.NET', 'SQL Server', 'Arquitectura de 3 capas'],
    summary:
      'Gestión de autos, clientes y pólizas para la aseguradora ficticia "Seguros Avanza". Arquitectura de 3 capas (presentación, lógica de negocio y acceso a datos) y base de datos en SQL Server con procedimientos almacenados, vistas y restricciones de integridad.',
    problem:
      'Una aseguradora necesita registrar autos, clientes y pólizas en un mismo sistema, sin datos duplicados y sin pólizas que apunten a vehículos o clientes que no existen.',
    contributions: [
      'Diseñé la base de datos en SQL Server con procedimientos almacenados, vistas y restricciones de integridad.',
      'Separé la aplicación en tres capas: presentación, lógica de negocio y acceso a datos con ADO.NET.',
      'Construí los formularios de mantenimiento para registrar, actualizar y consultar autos, clientes y pólizas.',
    ],
    repo: 'https://github.com/PieroMateo/Seguros_Auto',
    shots: [
      {
        src: '/images/polizas-menu.webp',
        alt: 'Menú principal del sistema de pólizas de Seguros Avanza',
        caption: 'Menú principal',
        url: 'seguros-avanza/menu',
      },
      {
        src: '/images/polizas-mant.webp',
        alt: 'Formulario de mantenimiento y actualización de autos',
        caption: 'Mantenimiento y actualización de autos',
        url: 'seguros-avanza/autos',
      },
    ],
  },
  {
    slug: 'microservicios',
    number: '03',
    name: 'Plataforma Hasamy en microservicios',
    title: ['Microservicios ', 'Hasamy'],
    tagline: 'Backend de una plataforma de eventos, dividido en cinco servicios.',
    tags: ['Proyecto académico', '2026'],
    highlights: [
      'Un API Gateway con Spring Cloud Gateway reparte las peticiones entre cinco microservicios.',
      'Servicios de catálogo, persona, seguridad, finanzas y operaciones, cada uno en capas.',
      'Entidades mapeadas con JPA sobre MySQL y endpoints probados en Postman.',
    ],
    // Cifras contadas en el repositorio: carpetas ms-* y clases *Controller
    metrics: [
      { value: '5', label: 'Microservicios' },
      { value: '48', label: 'Controladores' },
    ],
    type: 'Backend en microservicios con Spring Boot',
    stack: ['Java', 'Spring Boot', 'Spring Cloud Gateway', 'JPA', 'MySQL', 'Maven'],
    summary:
      'Backend de Hasamy, una plataforma de eventos, hecho con microservicios en Java y Spring Boot. Un API Gateway recibe todas las peticiones y las envía al servicio que corresponde: catálogo, persona, seguridad, finanzas u operaciones. Cada servicio está separado en capas (controller, service, repository, entity) y guarda sus datos en MySQL con JPA.',
    problem:
      'Una plataforma de eventos maneja muchas cosas a la vez: ponentes, sedes, reservas, pagos, asistencia y quién puede hacer qué. Si todo vive en una sola aplicación, un cambio en una parte puede romper otra. Separarla en servicios permite trabajar cada parte por su cuenta.',
    contributions: [
      'Armé el API Gateway con Spring Cloud Gateway, una sola entrada que envía /api/catalogo, /api/persona, /api/seguridad, /api/finanzas y /api/operaciones a su servicio.',
      'Construí los cinco microservicios con Spring Boot, con 48 controladores REST separados en capas controller, service, repository y entity.',
      'Mapeé las entidades con JPA sobre MySQL, gestioné las dependencias con Maven y probé los endpoints en Postman, revisando solicitudes, códigos HTTP y respuestas JSON.',
    ],
    repo: 'https://github.com/PieroMateo/Hasamy-microservices-springboot',
    shots: [
      {
        src: '/images/ms-codigo.webp',
        alt: 'Estructura del proyecto y ClienteController abiertos en IntelliJ IDEA',
        caption: 'Estructura del proyecto y ClienteController en IntelliJ',
        url: 'intellij/ClienteController.java',
      },
      {
        // Diagrama hecho a partir del repositorio: rutas del gateway, puertos y controladores de cada servicio
        src: '/images/ms-arquitectura.webp',
        alt: 'Diagrama de arquitectura: un API Gateway con Spring Cloud Gateway enruta las peticiones a cinco microservicios (catálogo, persona, seguridad, finanzas y operaciones) que comparten una base MySQL',
        caption: 'Arquitectura: un gateway y cinco microservicios',
        url: 'hasamy-solucion/arquitectura',
      },
      {
        src: null,
        pending: true,
        alt: 'Petición POST en Postman con respuesta 201 Created',
        caption: 'POST con respuesta 201 en Postman',
        url: 'postman/POST',
      },
      {
        src: null,
        pending: true,
        alt: 'Petición GET en Postman con su respuesta JSON',
        caption: 'GET con su respuesta JSON en Postman',
        url: 'postman/GET',
      },
    ],
  },
  {
    slug: 'ciberelectrik',
    number: '04',
    name: 'CiberElectrik',
    title: ['Ciber', 'Electrik'],
    tagline: 'Aplicación web de ventas y tickets de pedido.',
    tags: ['Proyecto académico', '2026'],
    highlights: [
      'Ticket de venta que descuenta el stock al registrar y lo devuelve al anular.',
      'Spring Security con BCrypt, acceso por rol y protección CSRF.',
      'DTO con ModelMapper y un servicio genérico reutilizable.',
    ],
    metrics: [
      { value: '11', label: 'Mantenimientos' },
      { value: '3', label: 'Capas' },
    ],
    type: 'Aplicación web en Spring Boot',
    stack: ['Java', 'Spring Boot', 'Spring Data JPA', 'Thymeleaf', 'Spring Security', 'MySQL'],
    summary:
      'Aplicación web de ventas que gestiona clientes, empleados, productos y tickets de pedido. Está hecha con Spring Boot, Spring Data JPA y Thymeleaf sobre MySQL, y usa Spring Security para el inicio de sesión y los permisos por rol.',
    problem:
      'Una tienda necesita registrar sus ventas sin descuadrar el stock y sin que cualquier empleado pueda modificar datos delicados, como las cuentas del personal.',
    contributions: [
      'Organicé la aplicación en capas (controller, service, repository), con un servicio genérico reutilizable y DTO mapeados con ModelMapper.',
      'Desarrollé el ticket de pedido con su detalle: descuenta el stock al registrar, lo devuelve al anular y siempre usa al empleado que inició sesión.',
      'Configuré Spring Security con claves cifradas en BCrypt, acceso por rol y protección CSRF, y agregué paginación y eliminado lógico a todos los mantenimientos.',
    ],
    repo: null,
    shots: [
      {
        src: '/images/ciber-ticket.webp',
        cover: '/images/ciber-ticket-foco.webp',
        alt: 'Detalle de un ticket de venta en CiberElectrik con cliente, empleado que atendió, productos y total',
        caption: 'Detalle del ticket de venta',
        url: 'ciberelectrik5/ticketpedido',
      },
      {
        src: '/images/ciber-inicio.webp',
        cover: '/images/ciber-inicio-foco.webp',
        alt: 'Panel de administración de CiberElectrik con accesos a productos, empleados, clientes y tickets de venta',
        caption: 'Panel de administración',
        url: 'ciberelectrik5/menuprincipal',
      },
      {
        src: '/images/ciber-productos.webp',
        cover: '/images/ciber-productos-foco.webp',
        alt: 'Lista de productos de CiberElectrik con precio, stock, marca y categoría de cada artículo',
        caption: 'Lista de productos con su marca, categoría, precio y stock',
        url: 'ciberelectrik5/producto/listar',
      },
      {
        src: '/images/ciber-tickets.webp',
        cover: '/images/ciber-tickets-foco.webp',
        alt: 'Lista de tickets de venta de CiberElectrik con cliente, empleado, total y acciones para ver e imprimir',
        caption: 'Tickets de venta con su cliente, vendedor y total',
        url: 'ciberelectrik5/ticketpedido/listar',
      },
      {
        src: '/images/ciber-cliente.webp',
        cover: '/images/ciber-cliente-foco.webp',
        alt: 'Formulario de registro de cliente de CiberElectrik con datos personales, contacto y ubicación',
        caption: 'Registro de clientes con datos personales y de contacto',
        url: 'ciberelectrik5/cliente/registro',
      },
    ],
  },
]

export const readyShots = (project) => project.shots.filter((shot) => !shot.pending)

// Capturas para portadas: las listas o, si aún no hay ninguna, la primera reservada (se dibuja como espacio vacío)
export const coverShots = (project) => {
  const ready = readyShots(project)
  return ready.length ? ready : project.shots.slice(0, 1)
}

export const getProject = (slug) => projects.find((project) => project.slug === slug)
