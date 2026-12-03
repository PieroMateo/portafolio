import { SiDotnet, SiReact, SiPython, SiGit, SiHtml5, SiCss, SiJavascript, SiNodedotjs } from 'react-icons/si'
// Simple Icons retiró Java y SQL Server por pedido de sus marcas: se usan los de Devicons.
import { DiJava, DiMsqlServer } from 'react-icons/di'
import PowerBiIcon from '../components/ui/PowerBiIcon'

// Tecnologías y lo que hago con cada una. Las píldoras salen de los proyectos del portafolio.
export const stack = [
  {
    name: 'Java',
    category: 'Backend',
    icon: DiJava,
    skills: ['Spring Boot', 'APIs REST', 'HTTP/JSON', 'JPA', 'Maven', 'Microservicios', 'Spring Cloud Gateway'],
  },
  {
    name: 'C# / .NET',
    category: 'Backend y escritorio',
    icon: SiDotnet,
    skills: ['Arquitectura de 3 capas', 'CRUD', 'ADO.NET'],
  },
  {
    name: 'SQL Server y MySQL',
    category: 'Base de datos',
    icon: DiMsqlServer,
    skills: ['T-SQL', 'Procedimientos almacenados', 'Vistas', 'Restricciones'],
  },
  {
    name: 'Power BI',
    category: 'Datos',
    icon: PowerBiIcon,
    skills: ['Power Query', 'Modelado', 'Filtros y segmentación', 'Cubos OLAP'],
  },
  {
    name: 'HTML',
    category: 'Estructura web',
    icon: SiHtml5,
    skills: ['HTML5 semántico', 'Plantillas Thymeleaf', 'Formularios', 'Accesibilidad'],
  },
  {
    name: 'CSS',
    category: 'Estilos y diseño',
    icon: SiCss,
    skills: ['Tailwind CSS', 'Flexbox y Grid', 'Diseño responsive', 'Animaciones y 3D'],
  },
  {
    name: 'JavaScript',
    category: 'Frontend',
    icon: SiJavascript,
    skills: ['ES6+', 'Manipulación del DOM', 'Validación de formularios', 'Fetch y Axios', 'GSAP'],
  },
  {
    name: 'React',
    category: 'Frontend',
    icon: SiReact,
    skills: ['Hooks', 'React Router', 'TypeScript', 'Tailwind CSS'],
  },
  {
    name: 'Node.js',
    category: 'Entorno de desarrollo',
    icon: SiNodedotjs,
    skills: ['npm', 'Vite', 'ESLint'],
  },
  {
    name: 'Python',
    category: 'Backend',
    icon: SiPython,
    skills: ['FastAPI', 'APIs REST'],
  },
  {
    name: 'Herramientas',
    category: 'Flujo de trabajo',
    icon: SiGit,
    skills: ['Git', 'GitHub', 'Postman', 'Maven', 'IntelliJ IDEA', 'Visual Studio'],
  },
]
