export const personalInfo = {
  name: "Jesús Díaz Tejeda",
  title: "Desarrollador Web Full Stack",
  location: "Barcelona, España",
  email: "jesusdiaz200414@gmail.com",
  phone: "623 38 30 19",
  linkedin: "https://www.linkedin.com/in/jesús-díaz-tejeda-213b9125b?utm_source=share_via&utm_content=profile&utm_medium=member_ios",
  github: "https://github.com/TigreAnonimo",
  tagline:
    "Desarrollador Web con experiencia en Node.js, Express y APIs REST. Formación en DAW y experiencia en entornos reales aplicando buenas prácticas, arquitectura por capas y desarrollo full stack.",
};

export const aboutParagraphs = [
  "Graduado como Programador Web, me encuentro abierto a nuevas oportunidades en el sector tecnológico, con el compromiso de seguir aprendiendo, creciendo y aportando valor en cada proyecto.",
  "A lo largo de los últimos cuatro años he desarrollado mi trayectoria profesional en el sector de la restauración, una experiencia que me ha permitido adquirir habilidades que considero fundamentales también en el ámbito tecnológico. He desempeñado puestos de responsabilidad como encargado en The Real Food y encargado senior en Popeyes, liderando equipos de trabajo, gestionando incidencias y ofreciendo un servicio profesional y cercano a los clientes.",
  "Trabajar de cara al público me ha enseñado a escuchar, comunicarme con claridad y mantener la calma ante situaciones que requieren rapidez y capacidad de resolución. He aprendido que detrás de cada problema existe una solución y que el trabajo en equipo, la organización y la paciencia son claves para conseguir resultados — principios que comparto plenamente con el desarrollo de software.",
  "Mi trayectoria profesional previa me ha permitido desarrollar competencias diferenciadoras: responsabilidad, liderazgo, adaptación al cambio, aprendizaje constante y una gran capacidad para trabajar con personas. Estoy convencido de que un buen programador no solo debe saber escribir código, sino también comprender las necesidades de quienes utilizarán las soluciones que desarrolla y saber colaborar eficazmente con su equipo.",
  "Me considero una persona proactiva, con muchas ganas de seguir formándome y asumir nuevos retos. Combino la motivación por crecer en el ámbito tecnológico con la experiencia laboral de quien conoce la importancia de la disciplina, el esfuerzo y la responsabilidad.",
];

export const transferableSkills = [
  "Gestión de equipos",
  "Resolución de problemas",
  "Trabajo bajo presión",
  "Atención al cliente",
  "Responsabilidad y autonomía",
  "Organización y multitarea",
];

export const techSkills = {
  backend: ["Node.js", "Express", "Spring Boot"],
  frontend: ["React", "TypeScript", "JavaScript", "HTML", "CSS"],
  database: ["MySQL"],
  tools: ["Git", "GitHub", "VS Code", "IntelliJ", "Postman", "Docker", "dotenv"],
  ai: ["GitHub Copilot", "Claude"],
};

export const projects = [
  {
    id: "supportflow",
    name: "SupportFlow",
    subtitle: "Sistema de Gestión de Tickets",
    type: "Full Stack",
    description:
      "Aplicación profesional para centralizar y gestionar tickets de soporte técnico dentro de una empresa, evitando pérdida de información, falta de seguimiento y caos en la comunicación interna.",
    highlights: [
      "API REST con Node.js + Express y arquitectura por capas",
      "CRUD completo de tickets con estados: pendiente, en progreso, resuelto",
      "Filtros por estado y validación de datos en backend",
      "Cliente API tipado en frontend con TypeScript",
      "Estructura preparada para migrar a base de datos real",
    ],
    futureImprovements: [
      "Autenticación",
      "Dashboard",
      "Notificaciones",
      "Integración con Slack/Teams",
      "MySQL / PostgreSQL",
    ],
    technologies: [
      "Node.js",
      "Express",
      "TypeScript",
      "HTML/CSS",
      "Git",
      "Postman",
    ],
    github: "https://github.com/jesusdiaz200414/supportflow",
    featured: true,
  },
  {
    id: "taskflow",
    name: "TaskFlow",
    subtitle: "Gestión de Tareas",
    type: "Full Stack",
    description:
      "Aplicación web completa con frontend y backend desacoplados para la gestión eficiente de tareas.",
    highlights: [
      "API RESTful con Node.js y Express",
      "Arquitectura por capas y manejo global de errores",
      "Middlewares: express.json, CORS, logger personalizado",
      "Consumo de API desde frontend con fetch",
      "Gestión de estados: loading, error, success",
    ],
    technologies: ["Node.js", "Express", "React", "JavaScript", "Git", "Postman"],
    github: "https://github.com/jesusdiaz200414",
    featured: true,
  },
  {
    id: "academic",
    name: "Proyectos Académicos",
    subtitle: "Formación DAW",
    type: "Académico",
    description:
      "Proyectos desarrollados durante la formación en Desarrollo de Aplicaciones Web.",
    highlights: [
      "Desarrollo de APIs REST con Spring Boot",
      "Diseño e implementación de bases de datos en MySQL",
      "Desarrollo frontend con React y TypeScript",
    ],
    technologies: ["Spring Boot", "MySQL", "React", "TypeScript"],
    featured: false,
  },
];

export const experience = [
  {
    id: "corner-studio",
    role: "Full Stack Developer",
    company: "Corner Studio",
    period: "2024 – 2026",
    type: "tech",
    description: [
      "Desarrollo de interfaces modernas y funcionales con React, TypeScript, HTML y CSS",
      "Implementación de APIs REST y lógica de negocio con Node.js y Express",
      "Integración de frontend y backend mediante consumo de APIs y manejo de estados",
      "Diseño y optimización de bases de datos en MySQL",
      "Refactorización de código para mejorar rendimiento, mantenibilidad y escalabilidad",
      "Colaboración con equipo técnico aplicando metodologías ágiles",
      "Uso de Git y GitHub para control de versiones y flujos colaborativos",
    ],
    technologies: [
      "Node.js",
      "Express",
      "React",
      "TypeScript",
      "MySQL",
      "Git",
      "Docker",
      "Postman",
    ],
  },
  {
    id: "popeyes",
    role: "Encargado Senior",
    company: "Popeyes",
    period: "2022 – 2024",
    type: "leadership",
    description: [
      "Liderazgo de equipos de trabajo en entorno de alta demanda",
      "Gestión de incidencias y resolución rápida de problemas operativos",
      "Coordinación de turnos, inventario y calidad del servicio",
      "Atención profesional y cercana al cliente",
    ],
    skills: ["Liderazgo", "Gestión de equipos", "Trabajo bajo presión"],
  },
  {
    id: "real-food",
    role: "Encargado",
    company: "The Real Food",
    period: "2022 – 2023",
    type: "leadership",
    description: [
      "Supervisión de operaciones diarias del local",
      "Formación y coordinación del equipo de sala y cocina",
      "Garantía de estándares de calidad y servicio al cliente",
    ],
    skills: ["Responsabilidad", "Organización", "Atención al cliente"],
  },
  {
    id: "roblox",
    role: "Soporte de Moderación y Control de Usuario",
    company: "Roblox",
    period: "2022",
    type: "tech",
    description: [
      "Gestión de usuarios y mantenimiento de entornos seguros",
      "Resolución de incidencias técnicas y soporte a usuarios",
      "Desarrollo de habilidades en análisis de problemas y administración de sistemas",
      "Experiencia en comunidades digitales a gran escala",
    ],
    skills: ["Análisis de problemas", "Soporte técnico", "Administración"],
  },
];

export const education = [
  {
    title: "CFGS Desarrollo de Aplicaciones Web (DAW)",
    institution: "Formación Profesional Superior",
    period: "2024 – 2026",
    description:
      "Cursos y proyectos en backend, frontend y bases de datos. Especialización en desarrollo full stack.",
  },
];

export const languages = [
  { name: "Castellano", level: "Nativo", percentage: 100 },
  { name: "Inglés", level: "Básico", percentage: 40 },
];

export const contactContent = {
  label: "Conectemos",
  title: "Me encantaría saber de ti",
  subtitle:
    "Si tienes una oferta de trabajo, quieres conocerme un poco más o simplemente charlar sobre tecnología — estaré encantado de leerte.",
  intro:
    "Desarrollador web full stack con experiencia en proyectos reales y formación sólida. Estoy abierto a nuevas oportunidades profesionales en las que pueda aportar mi dedicación, capacidad de aprendizaje y la experiencia adquirida liderando equipos en entornos exigentes.",
  closing:
    "Si algo de lo que has visto encaja con lo que buscas, no dudes en escribirme.",
  openTo: [
    {
      title: "Ofertas de empleo",
      description: "Posiciones en desarrollo web, tecnología y equipos de producto",
    },
    {
      title: "Conocernos",
      description: "Charlar sobre mi trayectoria, proyectos o el sector tech",
    },
    {
      title: "Colaborar",
      description: "Proyectos, ideas o aprendizaje en comunidad",
    },
  ],
  emailSubject: "Hola Jesús — vi tu portfolio",
};

export const navLinks = [
  { href: "#inicio", label: "Inicio" },
  { href: "#sobre-mi", label: "Sobre mí" },
  { href: "#habilidades", label: "Habilidades" },
  { href: "#proyectos", label: "Proyectos" },
  { href: "#experiencia", label: "Experiencia" },
  { href: "#contacto", label: "Conectemos" },
];
