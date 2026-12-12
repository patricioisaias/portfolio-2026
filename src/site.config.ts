export interface SocialLink {
  name: string;
  href: string;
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
  navItems: NavItem[];
  socialLinks: SocialLink[];
}

export const siteConfig: SiteConfig = {
  author: 'Patricio Céspedes',
  fullName: 'Patricio Isaías Céspedes Veloso',
  role: 'Desarrollador Backend',
  title: 'Patricio Céspedes — Desarrollador Backend',
  description:
    'Portafolio de Patricio Céspedes. Estudiante de Analista Programador en Duoc UC, enfocado en desarrollo backend con Java, Spring Boot y bases de datos relacionales.',
  url: 'https://patriciocespedes.vercel.app',
  email: 'patricio.isaiascv@gmail.com',
  location: 'Santiago, Chile',
  navItems: [
    { name: 'Proyectos', href: '/projects' },
    { name: 'Sobre mí', href: '/about' },
    { name: 'Fotografía', href: '/photography' },
    { name: 'Contacto', href: '/#contacto' },
  ],
  socialLinks: [
    {
      name: 'GitHub',
      href: 'https://github.com/patricioisaias',
      label: 'Perfil de GitHub',
    },
    {
      name: 'LinkedIn',
      href: 'https://linkedin.com/in/patricioisaias',
      label: 'Perfil de LinkedIn',
    },
  ],
};
