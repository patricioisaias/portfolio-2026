export interface SocialLink {
  name: string;
  href: string;
  handle?: string;
  label: string;
}

export interface NavItem {
  name: string;
  href: string;
}

export interface SiteConfig {
  author: string;
  fullName: string;
  role: string;
  title: string;
  description: string;
  url: string;
  email: string;
  location: string;
  availability: string;
  navItems: NavItem[];
  socialLinks: SocialLink[];
}

export const siteConfig: SiteConfig = {
  author: 'Patricio Céspedes',
  fullName: 'Patricio Isaías Céspedes Veloso',
  role: 'Desarrollador Backend Java',
  title: 'Patricio Céspedes — Desarrollador Backend Java | Portafolio',
  description:
    'Portafolio de Patricio Céspedes, Desarrollador Backend Java (Spring Boot, Spring Security JWT, JPA/Hibernate, Microservicios, MySQL, Oracle, JUnit 5, Mockito, Docker y AWS). En búsqueda de práctica profesional 2027.',
  url: 'https://patriciocespedes.vercel.app',
  email: 'patricio.isaiascv@gmail.com',
  location: 'Santiago, Chile',
  availability: 'En búsqueda de práctica profesional 2027',
  navItems: [
    { name: 'Proyectos', href: '/projects' },
    { name: 'Fotografía', href: '/photography' },
    { name: 'Sobre mí', href: '/about' },
    { name: 'Contacto', href: '/#contacto' },
  ],
  socialLinks: [
    {
      name: 'GitHub',
      href: 'https://github.com/patricioisaias',
      handle: '@patricioisaias',
      label: 'Explorar repositorios y código en GitHub',
    },
    {
      name: 'LinkedIn',
      href: 'https://linkedin.com/in/patricioisaias',
      handle: 'in/patricioisaias',
      label: 'Conectar profesionalmente en LinkedIn',
    },
  ],
};
