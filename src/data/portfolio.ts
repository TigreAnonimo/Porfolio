export const personalInfo = {
  name: "Jesús Díaz Tejeda",
  title: "Desarrollador Web Full Stack",
  location: "Barcelona, España",
  email: "jesusdiaz200414@gmail.com",
  phone: "623 38 30 19",
  linkedin: "",
  github: "https://github.com/TigreAnonimo",
  availability: "Abierto a nuevas oportunidades",
  tagline:
    "Construyo aplicaciones web que se usan de verdad: encargos, inventario y operación diaria. React, TypeScript y backends con Node o Supabase, desplegados en producción.",
};

export const aboutParagraphs = [
  "Soy desarrollador web full stack. Me interesa el software que resuelve un problema concreto en un negocio, no las demos que se quedan en el repositorio.",
  "En los últimos proyectos he llevado productos de punta a punta: interfaz, datos, autenticación, despliegue y uso real por un equipo. Carns Arrom es el ejemplo más claro: una app interna en producción para una carnicería, con PIN, encargos, neveras e inventario.",
  "Antes de programar lideré equipos en restauración. Esa parte no es relleno: sé trabajar bajo presión, hablar con quien usa el producto y cerrar el trabajo. Combino eso con formación en DAW y un stack moderno (React, TypeScript, Node, Supabase).",
];

export const transferableSkills = [
  "Gestión de equipos",
  "Resolución de problemas",
  "Trabajo bajo presión",
  "Atención al cliente",
  "Autonomía",
  "Organización",
];

export const techSkills = {
  frontend: ["React", "TypeScript", "Next.js", "Vite", "Tailwind CSS", "HTML", "CSS"],
  backend: ["Node.js", "Express", "Supabase", "APIs REST", "Spring Boot"],
  database: ["PostgreSQL", "MySQL"],
  tools: ["Git", "GitHub", "Vercel", "PWA", "Docker", "Postman"],
};

export type ProjectStatus = "produccion" | "desarrollo" | "estudio" | "propio";

export interface Project {
  id: string;
  name: string;
  subtitle: string;
  type: string;
  status: ProjectStatus;
  description: string;
  highlights: string[];
  technologies: string[];
  github?: string;
  live?: string;
  featured?: boolean;
}

export const projects: Project[] = [
  {
    id: "carns-arrom",
    name: "Carns Arrom",
    subtitle: "Gestión interna de carnicería",
    type: "Producto en producción",
    status: "produccion",
    featured: true,
    description:
      "Aplicación interna que usa el equipo de Carns Arrom cada día: encargos de clientes con número por día, inventario, temperaturas de neveras y base de datos del equipo. PWA con PIN, español y catalán, y datos en Supabase.",
    highlights: [
      "Encargos con cliente, teléfono, líneas de producto (ud/kg) y estados de pedido",
      "Revisión diaria de 7 neveras con alertas de temperatura",
      "Inventario, historial y copias de seguridad",
      "Login por PIN, roles admin y PWA instalable",
      "React, TypeScript, Vite, Tailwind y PostgreSQL en Supabase",
    ],
    technologies: ["React", "TypeScript", "Vite", "Tailwind", "Supabase", "PostgreSQL", "PWA", "Vercel"],
    github: "https://github.com/TigreAnonimo/CarnsArrom",
    live: "https://carns-arrom.vercel.app",
  },
  {
    id: "supportflow",
    name: "SupportFlow",
    subtitle: "Tickets de soporte interno",
    type: "Full Stack",
    status: "propio",
    featured: true,
    description:
      "Sistema propio de tickets de soporte: estados, seguimiento y un frontend tipado conectado a una API REST. Lo uso yo; no es un producto de un cliente.",
    highlights: [
      "API REST con Node.js y Express, arquitectura por capas",
      "CRUD de tickets: pendiente, en progreso, resuelto",
      "Dashboard, detalle y edición desde el cliente",
      "Frontend en React y TypeScript",
    ],
    technologies: ["Node.js", "Express", "TypeScript", "React", "Vercel"],
    github: "https://github.com/TigreAnonimo/SUPPORTFLOW",
    live: "https://supportflow-pearl.vercel.app",
  },
  {
    id: "carpinteria",
    name: "Carpintería Los Artesanos",
    subtitle: "Web corporativa",
    type: "Frontend",
    status: "estudio",
    description:
      "Sitio corporativo con Next.js 15: Server Components, ISR en galería, Server Actions en el formulario y SEO por ruta. Enfoque de producción aunque el contenido sea de estudio.",
    highlights: [
      "Next.js 15, TypeScript y Tailwind",
      "Renderizado híbrido e imágenes optimizadas",
      "Formulario de contacto con Server Actions",
    ],
    technologies: ["Next.js", "TypeScript", "Tailwind", "Vercel"],
    github: "https://github.com/TigreAnonimo/carpinteria-los-artesanos",
    live: "https://carpinteria-los-artesanos-seven.vercel.app",
  },
  {
    id: "taskflow",
    name: "TaskFlow",
    subtitle: "Gestor de tareas",
    type: "Frontend",
    status: "estudio",
    description:
      "Gestor de tareas con prioridades, filtros, modo oscuro y persistencia en el navegador. Proyecto claro de interfaz y estado en el cliente.",
    highlights: [
      "Alta, edición, completado y filtros por prioridad",
      "Persistencia en localStorage",
      "Interfaz con Tailwind",
    ],
    technologies: ["JavaScript", "HTML", "CSS", "Tailwind"],
    github: "https://github.com/TigreAnonimo/TaskFlowProject",
    live: "https://task-flow-project-six.vercel.app",
  },
];

export const experience = [
  {
    id: "carns-arrom-work",
    role: "Desarrollador Full Stack",
    company: "Carns Arrom",
    period: "2026",
    type: "tech" as const,
    description: [
      "Diseño y desarrollo de la aplicación interna usada por el equipo (encargos, neveras, inventario)",
      "Backend con Supabase (PostgreSQL, RLS y funciones SQL) y frontend en React + TypeScript",
      "Despliegue en Vercel, PWA e idioma español / catalán",
    ],
    technologies: ["React", "TypeScript", "Supabase", "Vercel"],
  },
  {
    id: "corner-studio",
    role: "Full Stack Developer",
    company: "Corner Studio",
    period: "2024 – 2026",
    type: "tech" as const,
    description: [
      "Interfaces con React, TypeScript, HTML y CSS",
      "APIs REST y lógica de negocio con Node.js y Express",
      "Bases de datos MySQL y flujos de trabajo con Git",
      "Proyectos web con Next.js y despliegue en Vercel",
    ],
    technologies: ["Node.js", "Express", "React", "TypeScript", "Next.js", "MySQL", "Git"],
  },
  {
    id: "popeyes",
    role: "Encargado Senior",
    company: "Popeyes",
    period: "2022 – 2024",
    type: "leadership" as const,
    description: [
      "Liderazgo de equipos en un entorno de alta demanda",
      "Incidencias, turnos, inventario y calidad de servicio",
    ],
    skills: ["Liderazgo", "Gestión de equipos", "Trabajo bajo presión"],
  },
  {
    id: "real-food",
    role: "Encargado",
    company: "The Real Food",
    period: "2022 – 2023",
    type: "leadership" as const,
    description: [
      "Operación diaria del local y coordinación de sala y cocina",
      "Estándares de calidad y trato con el cliente",
    ],
    skills: ["Responsabilidad", "Organización", "Atención al cliente"],
  },
  {
    id: "roblox",
    role: "Soporte de Moderación y Control de Usuario",
    company: "Roblox",
    period: "2022",
    type: "tech" as const,
    description: [
      "Soporte a usuarios y resolución de incidencias en una comunidad a gran escala",
    ],
    skills: ["Soporte técnico", "Análisis de problemas"],
  },
];

export const education = [
  {
    title: "CFGS Desarrollo de Aplicaciones Web (DAW)",
    institution: "Formación Profesional Superior",
    period: "2024 – 2026",
    description: "Backend, frontend y bases de datos. Proyectos full stack aplicados a producto.",
  },
];

export const languages = [
  { name: "Castellano", level: "Nativo", percentage: 100 },
  { name: "Catalán", level: "Profesional", percentage: 70 },
  { name: "Inglés", level: "Básico", percentage: 40 },
];

export const contactContent = {
  label: "Contacto",
  title: "Hablemos",
  subtitle: "Oferta de trabajo, una duda sobre un proyecto o una conversación corta. Respondo por email.",
  intro:
    "Busco un equipo de producto o desarrollo web donde pueda aportar código, criterio y constancia. Tengo proyectos en producción y experiencia liderando gente en entornos exigentes.",
  closing: "Si encaja, escríbeme. No hace falta un mensaje largo.",
  openTo: [
    {
      title: "Empleo",
      description: "Desarrollo web, full stack o frontend con TypeScript",
    },
    {
      title: "Producto",
      description: "Apps internas y herramientas para equipos reales",
    },
    {
      title: "Colaborar",
      description: "Proyectos concretos con alcance y fecha",
    },
  ],
  emailSubject: "Hola Jesús — he visto tu portfolio",
};

export const navLinks = [
  { href: "#inicio", label: "Inicio" },
  { href: "#sobre-mi", label: "Sobre mí" },
  { href: "#habilidades", label: "Stack" },
  { href: "#proyectos", label: "Proyectos" },
  { href: "#experiencia", label: "Experiencia" },
  { href: "#contacto", label: "Contacto" },
];

export const statusLabels: Record<ProjectStatus, string> = {
  produccion: "En producción",
  desarrollo: "En desarrollo",
  estudio: "Estudio / práctica",
  propio: "Estudio propio",
};
