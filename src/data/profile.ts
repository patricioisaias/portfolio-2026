export interface SkillCategory {
  id: string;
  index: string;
  category: string;
  summary: string;
  skills: string[];
}

export interface EngineeringPillar {
  index: string;
  title: string;
  description: string;
  evidence: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  location?: string;
  period: string;
  description: string;
  href?: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  highlight?: string;
}

export interface AwardItem {
  title: string;
  institution: string;
  year: string;
  context?: string;
}

export interface LanguageItem {
  name: string;
  level: string;
  code: string;
}

export interface ChronologyProject {
  name: string;
  desc: string;
  href?: string;
  domain: 'Software' | 'Creative Tech' | 'Fotografía' | 'Música & Escena';
}

export interface ChronologyYear {
  year: string;
  items: ChronologyProject[];
}

export const stackGroups: SkillCategory[] = [
  {
    id: 'backend',
    index: '01',
    category: 'Backend & Lenguajes',
    summary: 'Desarrollo de APIs REST seguras, persistencia ORM y arquitecturas de microservicios.',
    skills: [
      'Java 21',
      'Spring Boot',
      'Spring Security (JWT)',
      'Spring Data JPA',
      'Hibernate',
      'APIs REST',
      'API Gateway',
      'Eureka',
      'SQL',
      'Python',
      'JavaScript',
      'Kotlin',
    ],
  },
  {
    id: 'databases-cloud',
    index: '02',
    category: 'Datos, Cloud & Infra',
    summary: 'Modelado relacional y documental, contenedorización y entornos Linux/Cloud.',
    skills: [
      'MySQL',
      'Oracle Database',
      'MongoDB',
      'AWS',
      'Docker',
      'Docker Compose',
      'Linux',
    ],
  },
  {
    id: 'testing-tools',
    index: '03',
    category: 'Testing & Calidad',
    summary: 'Pruebas unitarias, aislamiento con mocks, contratos de API y gestión de builds.',
    skills: [
      'JUnit 5',
      'Mockito',
      'OpenAPI / Swagger',
      'Postman',
      'Maven',
      'Git / GitHub',
    ],
  },
  {
    id: 'frontend-ai',
    index: '04',
    category: 'Frontend, IA & Creative Tech',
    summary: 'Interfaces web complementarias, desarrollo asistido por IA y sistemas interactivos.',
    skills: [
      'React',
      'Astro',
      'Tailwind CSS',
      'Claude Code',
      'Antigravity',
      'p5.js',
      'Arduino / Max/MSP',
    ],
  },
];

export const engineeringPillars: EngineeringPillar[] = [
  {
    index: '01',
    title: 'Backend Java & Seguridad JWT',
    description:
      'Implementación de APIs REST con Java 21 y Spring Boot, autenticación stateless con Spring Security (JWT), validación de contratos, manejo de excepciones y acceso a datos con Spring Data JPA / Hibernate.',
    evidence: 'Aplicado en Sportmedics y Forte & Piano.',
  },
  {
    index: '02',
    title: 'Microservicios, Testing & OpenAPI',
    description:
      'Diseño de servicios desacoplados con API Gateway y descubrimiento dinámico en Eureka, respaldados por pruebas automatizadas (JUnit 5, Mockito) y documentación interactiva con Swagger/OpenAPI.',
    evidence: '4 microservicios en Forte & Piano · Suite JUnit 5/Mockito en Sportmedics.',
  },
  {
    index: '03',
    title: 'Liderazgo y Gestión Real',
    description:
      'Experiencia fundando una academia online (+25 estudiantes formados en programación con JS) y liderando equipos interdisciplinarios de 7 personas en proyectos financiados.',
    evidence: 'Generative Academy (2023–2025) y VOLTHAUS — Premio Azul U. de Chile.',
  },
];

export const experience: ExperienceItem[] = [
  {
    role: 'Fundador y desarrollador',
    company: 'Generative Academy · Remoto',
    period: 'Ene. 2023 – Ene. 2025',
    description:
      'Fundé y gestioné una academia online de programación creativa, formando a más de 25 estudiantes en lógica de programación y desarrollo interactivo con JavaScript y p5.js. Administré la plataforma web, personalización de tiendas e-commerce en Shopify, captación de estudiantes y soporte técnico.',
  },
  {
    role: 'Director de proyecto',
    company: 'VOLTHAUS · Universidad de Chile',
    period: 'Mar. 2020 – Ago. 2022',
    description:
      'Lideré un equipo interdisciplinario de siete integrantes en el desarrollo de un proyecto tecnológico-artístico financiado por la Universidad de Chile. Integré sensores con Arduino y desarrollé sistemas en Max/MSP para procesar movimiento y generar sonido en tiempo real.',
    href: '/projects/volthaus',
  },
  {
    role: 'Pasante — Técnico de Montaje',
    company: 'Museo de Arte Contemporáneo (MAC)',
    period: 'Sep. 2019 – Dic. 2019',
    description:
      'Asistencia técnica en el montaje y operación de esculturas cinéticas y sistemas electromecánicos para la exposición individual del artista suizo Zimoun en MAC Quinta Normal.',
    href: '/projects/zimoun',
  },
  {
    role: 'Ayudante de Cátedra',
    company: 'Universidad de Chile',
    period: 'Mar. 2019 – Nov. 2019',
    description:
      'Apoyo docente y acompañamiento académico a estudiantes en la Facultad de Artes.',
  },
];

export const education: EducationItem[] = [
  {
    degree: 'Analista Programador',
    institution: 'Duoc UC · Santiago, Chile',
    period: 'Mar. 2025 – 2027 (En curso)',
    highlight: 'Enfocado en desarrollo Backend con Java 21, Spring Boot, bases de datos relacionales, testing y cloud.',
  },
  {
    degree: 'Licenciatura en Artes, mención Composición',
    institution: 'Universidad de Chile · Santiago, Chile',
    period: '2020',
    highlight: 'Titulado con Distinción máxima (6,2).',
  },
  {
    degree: 'Formación Artística, mención Interpretación en Piano',
    institution: 'Liceo Experimental Artístico',
    period: '2008 – 2011',
  },
  {
    degree: 'Enseñanza Media',
    institution: 'Instituto Nacional José Miguel Carrera',
    period: '2007 – 2012',
  },
];

export const awards: AwardItem[] = [
  {
    title: 'Premio Azul a la Creatividad Estudiantil',
    institution: 'Universidad de Chile',
    year: '2019',
    context: 'Financiamiento y distinción al proyecto tecnológico-artístico VOLTHAUS.',
  },
  {
    title: 'Distinción Máxima (6,2) — Licenciatura en Artes',
    institution: 'Universidad de Chile',
    year: '2020',
    context: 'Calificación final de titulación en la mención de Composición.',
  },
];

export const languages: LanguageItem[] = [
  { name: 'Español', level: 'Nativo', code: 'ES' },
  { name: 'Inglés', level: 'B2 — Intermedio alto', code: 'EN' },
  { name: 'Alemán', level: 'A1 — Inicial', code: 'DE' },
];

export const selectedProjectsChronology: ChronologyYear[] = [
  {
    year: '2025 – 2026',
    items: [
      {
        name: 'Sportmedics — Gestión de gimnasio',
        desc: 'Plataforma Full Stack con Java 21, Spring Boot, Spring Security (JWT), MySQL, React, JUnit 5 y Mockito.',
        href: '/projects/sportmedics',
        domain: 'Software',
      },
      {
        name: 'Forte & Piano — Plataforma e-commerce',
        desc: 'Arquitectura de 4 microservicios en Spring Boot con JWT compartido, API Gateway, Eureka y Swagger/OpenAPI.',
        href: '/projects/forte-piano',
        domain: 'Software',
      },
    ],
  },
  {
    year: '2024',
    items: [
      {
        name: 'ARAUCO',
        desc: 'Colección de 128 piezas de arte generativo procedural en p5.js publicada en fxhash.',
        href: '/projects/arauco',
        domain: 'Creative Tech',
      },
    ],
  },
  {
    year: '2023',
    items: [
      {
        name: 'Generative Academy',
        desc: 'Academia online fundada y gestionada (+25 estudiantes en JavaScript y p5.js) + personalización Shopify.',
        domain: 'Software',
      },
      {
        name: 'Monochrome Sonatas',
        desc: 'Serie documental de fotografía urbana en blanco y negro en Chile.',
        href: '/photography/monochrome-sonatas',
        domain: 'Fotografía',
      },
    ],
  },
  {
    year: '2022',
    items: [
      { name: 'Teppich', desc: 'Proyecto de arte generativo.', domain: 'Creative Tech' },
      { name: 'Madone Solitaire', desc: 'Proyecto de arte generativo.', domain: 'Creative Tech' },
      { name: 'Flores del Mal', desc: 'Proyecto de arte generativo.', domain: 'Creative Tech' },
      {
        name: 'SENBIOSIS',
        desc: 'Obra escénica interactiva derivada de la investigación VOLTHAUS.',
        href: '/projects/volthaus',
        domain: 'Creative Tech',
      },
    ],
  },
  {
    year: '2021',
    items: [
      {
        name: 'IRRTUM',
        desc: 'Procesador modular de audio, sampler y matriz de modulación en Pure Data.',
        href: '/projects/irrtum',
        domain: 'Creative Tech',
      },
      {
        name: 'Extracciones',
        desc: 'Políptico fotográfico 3×3 sobre danza contemporánea.',
        href: '/photography/extracciones',
        domain: 'Fotografía',
      },
      { name: 'Nexos', desc: 'Concurso de música electrónica.', domain: 'Música & Escena' },
    ],
  },
  {
    year: '2020',
    items: [
      {
        name: 'VOLTHAUS',
        desc: 'Sistema wearable interactivo con Arduino Nano y Max/MSP (equipo de 7 integrantes).',
        href: '/projects/volthaus',
        domain: 'Creative Tech',
      },
      {
        name: 'Archivo Fotográfico',
        desc: 'Selección de retratos, arquitectura y street photography.',
        href: '/photography/archivo',
        domain: 'Fotografía',
      },
      { name: 'GAMA', desc: 'Obra audiovisual.', domain: 'Música & Escena' },
      { name: 'Pris', desc: 'Obra de música de cámara.', domain: 'Música & Escena' },
    ],
  },
  {
    year: '2019',
    items: [
      { name: 'COLORADOR', desc: 'Aplicación para Android.', domain: 'Software' },
      {
        name: 'Zimoun: Estudio de Paisaje Sonoro',
        desc: 'Pasantía de montaje en MAC Quinta Normal y composición electroacústica.',
        href: '/projects/zimoun',
        domain: 'Creative Tech',
      },
      { name: 'Pasarela Cosmos', desc: 'Banda sonora.', domain: 'Música & Escena' },
    ],
  },
  {
    year: '2018',
    items: [
      { name: 'Amazonas (Relatos Sintéticos)', desc: 'Obra de música electroacústica.', domain: 'Música & Escena' },
      { name: '3 Miniaturas', desc: 'Obra para cuatro timbales.', domain: 'Música & Escena' },
      { name: '3 Estudios', desc: 'Obra para piano solo.', domain: 'Música & Escena' },
      { name: 'Trípticos', desc: 'Exposición individual (Espacio Elefante).', domain: 'Fotografía' },
    ],
  },
  {
    year: '2017',
    items: [
      { name: 'Relatos del Puente', desc: 'Exposición individual (FAU, Universidad de Chile).', domain: 'Fotografía' },
      { name: 'Retratos', desc: 'Exposición colectiva (Café Chincol, Barrio Bellas Artes).', domain: 'Fotografía' },
      { name: 'ESPINOLA 2017', desc: 'Registro fotográfico de backstage (Ñuñoa, Lastarria y Bellavista).', domain: 'Fotografía' },
    ],
  },
  {
    year: '2016',
    items: [
      { name: 'REFLEX', desc: 'Obra para tres bailarines, contrabajo y electrónica (Centro GAM y Espacio Matta).', domain: 'Música & Escena' },
      { name: 'Ascenso', desc: 'Intervención artística (Facultad de Artes, Universidad de Chile).', domain: 'Música & Escena' },
      { name: 'ESPINOLA Fashion Show', desc: 'Banda sonora (Facultad de Artes, Universidad de Chile).', domain: 'Música & Escena' },
      { name: 'Nuestra Facultad', desc: 'Serie fotográfica.', domain: 'Fotografía' },
    ],
  },
  {
    year: '2015',
    items: [
      { name: 'ESPINOLA Fashion Show', desc: 'Banda sonora y registro fotográfico (Barrio Lastarria).', domain: 'Música & Escena' },
      { name: 'Lehaim', desc: 'EP de música electrónica.', domain: 'Música & Escena' },
    ],
  },
  {
    year: '2013',
    items: [
      { name: 'Estación Común', desc: 'EP de música instrumental.', domain: 'Música & Escena' },
    ],
  },
];
