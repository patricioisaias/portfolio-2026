export interface TechGroup {
  category: string;
  items: string[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  description: string;
  href?: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  detail?: string;
}

export interface ArchiveYear {
  year: string;
  items: {
    name: string;
    desc: string;
    href?: string;
  }[];
}

export const techGroups: TechGroup[] = [
  {
    category: 'Backend',
    items: [
      'Java 21',
      'Spring Boot',
      'Spring Security (JWT)',
      'Spring Data JPA',
      'Hibernate',
      'APIs REST',
      'API Gateway',
      'Eureka',
      'Python',
      'Kotlin',
    ],
  },
  {
    category: 'Frontend',
    items: ['JavaScript', 'React', 'Astro', 'Tailwind CSS', 'HTML', 'CSS'],
  },
  {
    category: 'Bases de datos',
    items: ['MySQL', 'Oracle Database', 'SQL', 'MongoDB'],
  },
  {
    category: 'Herramientas e infraestructura',
    items: [
      'AWS',
      'Docker',
      'Docker Compose',
      'Linux',
      'JUnit 5',
      'Mockito',
      'OpenAPI / Swagger',
      'Postman',
      'Maven',
      'Git y GitHub',
    ],
  },
];

export const sportmedicsModules = [
  { name: 'Socios', detail: 'Registro, estado y ficha operativa de miembros.' },
  { name: 'Membresías', detail: 'Planes activos, renovaciones y control de vigencia.' },
  { name: 'Pagos', detail: 'Trazabilidad de cobros e historial por socio.' },
  { name: 'Asistencias', detail: 'Registro diario de ingresos al recinto.' },
];

export const experience: ExperienceItem[] = [
  {
    role: 'Fundador y desarrollador',
    company: 'Generative Academy',
    period: '2023 – 2025',
    description:
      'Creé y gestioné una academia online de programación creativa, donde formé a más de 25 estudiantes en lógica de programación con JavaScript y p5.js. También estuve a cargo de la plataforma web, soporte técnico y personalización de tiendas en Shopify.',
  },
  {
    role: 'Director de proyecto',
    company: 'VOLTHAUS · Universidad de Chile',
    period: '2020 – 2022',
    description:
      'Coordiné un equipo interdisciplinario de siete personas en un proyecto tecnológico-artístico financiado por la Universidad de Chile. Integré sensores con Arduino y desarrollé el procesamiento de sonido en tiempo real en Max/MSP.',
    href: '/projects/volthaus',
  },
  {
    role: 'Pasante de montaje',
    company: 'Museo de Arte Contemporáneo (MAC)',
    period: '2019',
    description:
      'Asistencia técnica en el montaje y funcionamiento de instalaciones electromecánicas para la exposición individual de Zimoun en la sede Quinta Normal.',
    href: '/projects/zimoun',
  },
  {
    role: 'Ayudante de cátedra',
    company: 'Universidad de Chile',
    period: '2019',
    description:
      'Apoyo docente y acompañamiento práctico a estudiantes del ramo Taller de Música Electroacústica en la Facultad de Artes.',
  },
];

export const education: EducationItem[] = [
  {
    degree: 'Analista Programador',
    institution: 'Duoc UC · Santiago',
    period: '2025 – 2027',
    detail: 'En curso. Enfoque en desarrollo backend con Java y bases de datos.',
  },
  {
    degree: 'Licenciatura en Artes, mención Composición',
    institution: 'Universidad de Chile',
    period: '2014 – 2020',
    detail: 'Titulado con distinción máxima (6,2).',
  },
];

export const additionalInfo = {
  languages: [
    { name: 'Español', level: 'Nativo' },
    { name: 'Inglés', level: 'B2 (intermedio alto)' },
    { name: 'Alemán', level: 'A1 (inicial)' },
  ],
  awards: [
    {
      title: 'Premio Azul a la Creatividad Estudiantil',
      institution: 'Universidad de Chile',
      year: '2019',
    },
  ],
};

export const workArchive: ArchiveYear[] = [
  {
    year: '2024',
    items: [
      {
        name: 'ARAUCO',
        desc: 'Serie de arte generativo en p5.js publicada en fxhash.',
        href: '/projects/arauco',
      },
    ],
  },
  {
    year: '2023',
    items: [
      {
        name: 'Monochrome Sonatas',
        desc: 'Serie fotográfica en blanco y negro.',
        href: '/photography/monochrome-sonatas',
      },
    ],
  },
  {
    year: '2022',
    items: [
      { name: 'Teppich', desc: 'Proyecto de arte generativo.' },
      { name: 'Madone Solitaire', desc: 'Proyecto de arte generativo.' },
      { name: 'Flores del Mal', desc: 'Proyecto de arte generativo.' },
      { name: 'SENBIOSIS', desc: 'Obra escénica interactiva.', href: '/projects/volthaus' },
    ],
  },
  {
    year: '2021',
    items: [
      { name: 'IRRTUM', desc: 'Procesador de audio en Pure Data.', href: '/projects/irrtum' },
      { name: 'Extracciones', desc: 'Serie fotográfica sobre danza.', href: '/photography/extracciones' },
      { name: 'Nexos', desc: 'Concurso de música electrónica.' },
    ],
  },
  {
    year: '2020',
    items: [
      { name: 'VOLTHAUS', desc: 'Proyecto interactivo con sensores y audio.', href: '/projects/volthaus' },
      { name: 'Archivo Fotográfico', desc: 'Retratos y fotografía callejera.', href: '/photography/archivo' },
      { name: 'GAMA', desc: 'Obra audiovisual.' },
      { name: 'Pris', desc: 'Obra de música de cámara.' },
    ],
  },
  {
    year: '2019',
    items: [
      { name: 'COLORADOR', desc: 'Aplicación para Android.' },
      { name: 'Zimoun: Estudio de Paisaje Sonoro', desc: 'Pasantía en MAC y composición.', href: '/projects/zimoun' },
      { name: 'Pasarela Cosmos', desc: 'Banda sonora.' },
    ],
  },
  {
    year: '2016 – 2018',
    items: [
      { name: 'Amazonas (Relatos Sintéticos)', desc: 'Obra electroacústica (2018).' },
      { name: 'Trípticos', desc: 'Exposición individual en Espacio Elefante (2018).' },
      { name: 'Relatos del Puente', desc: 'Exposición individual en FAU, U. de Chile (2017).' },
      { name: 'REFLEX', desc: 'Obra para danza, contrabajo y electrónica en GAM (2016).' },
    ],
  },
];
