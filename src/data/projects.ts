import { energyacsGallery, type SolutionScreenshot } from './energyacsGallery';

export type ProjectVideo = {
  src: string;
  poster: string;
  subtitle: string;
  duration: string;
};

export type TechnicalDetail = {
  title: string;
  description: string;
  evidence?: { label: string; url: string };
};

export type Project = {
  name: string;
  type?: string;
  description: string;
  technologies: string[];
  status: string;
  technicalDetails?: TechnicalDetail[];
  problemSolved?: string;
  role?: string;
  learning?: string;
  screenshots: string[];
  screenshotLabels?: string[];
  video?: ProjectVideo;
  solutionGallery?: SolutionScreenshot[];
  previewFit?: 'cover' | 'contain';
  previewFrame?: 'phone';
  featured?: boolean;
  demoUrl?: string;
  repositoryUrl?: string;
};

export const archivedProjects: Project[] = [
  {
    name: 'BYV.STOREEE',
    type: 'Catálogo de streetwear',
    description: 'Plataforma de comercio digital para una marca de streetwear, con catálogo dinámico, gestión de productos y administración de lanzamientos.',
    technologies: ['Next.js', 'TypeScript', 'Supabase', 'PostgreSQL', 'Vercel'],
    status: 'Proyecto comercial funcional',
    technicalDetails: [
      {
        title: 'Actualización de imágenes',
        description: 'Al reemplazar una foto, el sistema conserva el archivo anterior hasta que la base de datos confirma el cambio. Si el guardado falla, intenta retirar solo las imágenes nuevas.',
      },
      {
        title: 'Catálogo y datos',
        description: 'Next.js conecta el catálogo público y el panel de administración con Supabase. PostgreSQL relaciona cada producto con sus variantes e imágenes.',
      },
      {
        title: 'Control de acceso',
        description: 'Supabase Auth identifica al usuario. Las políticas de seguridad por fila (RLS) restringen la edición del catálogo al rol administrador.',
      },
      {
        title: 'Pruebas automatizadas',
        description: 'Hay casos para permisos, validación de productos y recuperación de archivos tras un guardado fallido.',
      },
    ],
    screenshots: [
      '/images/projects/byv-storeee/home.png',
      '/images/projects/byv-storeee/featured.png',
      '/images/projects/byv-storeee/stock.png',
      '/images/projects/byv-storeee/made-to-order.png',
      '/images/projects/byv-storeee/drops.png',
      '/images/projects/byv-storeee/categories.png',
      '/images/projects/byv-storeee/purchase-options.png',
      '/images/projects/byv-storeee/contact.png',
    ],
    previewFit: 'contain',
    featured: true,
    demoUrl: 'https://byv-storeee.vercel.app',
  },
  {
    name: 'Habita360',
    description:
      'Sistema de gestión inteligente para condominios, orientado a centralizar la administración de unidades, pagos, comunicados, reservas, mantenimiento, usuarios y roles.',
    problemSolved:
      'Ayuda a mejorar la organización administrativa de condominios mediante una plataforma web con vistas diferenciadas, autenticación y módulos internos.',
    technologies: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'JWT', 'API REST'],
    status: 'En desarrollo',
    role:
      'Desarrollo de interfaz, estructura de vistas, módulos administrativos, integración con backend, autenticación JWT y organización de rutas del frontend.',
    learning:
      'Demuestra desarrollo de un sistema web completo, consumo de API, manejo de autenticación, roles, vistas administrativas y solución de problemas reales.',
    screenshots: [],
  },
  {
    name: 'VoxIA',
    description:
      'Sistema personal orientado a la gestión digital de pedidos para negocios, permitiendo configurar catálogo, recibir pedidos por texto o voz, visualizar pedidos en cocina, entrenar términos de IA y revisar métricas operativas.',
    problemSolved:
      'Busca agilizar la operación de pequeños negocios mediante una solución digital que centraliza pedidos, productos, estados de preparación, historial y análisis de datos.',
    technologies: ['React Native', 'Expo', 'TypeScript', 'Python', 'FastAPI', 'WebSockets'],
    status: 'Prototipo funcional en desarrollo',
    role:
      'Desarrollo de interfaz, lógica de pedidos, catálogo, flujo de cocina, entrenamiento de términos, backend e integración en tiempo real.',
    learning:
      'Demuestra integración entre aplicación, backend, APIs, WebSockets, lógica de negocio, automatización e IA aplicada a pedidos.',
    screenshots: [],
    previewFit: 'contain',
  },
  {
    name: 'MiCloset',
    description: 'Aplicación móvil para organizar prendas, generar combinaciones personalizadas y planificar outfits mediante almacenamiento local.',
    technologies: ['Flutter', 'Dart', 'Hive'],
    status: 'Aplicación funcional en desarrollo',
    technicalDetails: [
      {
        title: 'Recomendaciones locales',
        description: 'El motor combina reglas de compatibilidad con las preferencias de la persona. Usa la distancia de Jaccard para comparar conjuntos de prendas y evitar sugerencias que solo cambian de orden.',
      },
      {
        title: 'Planificación sin duplicados',
        description: 'Hive guarda los planes separados del historial de uso. La aplicación evita repetir un outfit en la misma fecha y hora.',
      },
      {
        title: 'Gestión de fotos',
        description: 'En móvil, las fotos se copian al directorio privado de la aplicación. En la web, Hive conserva los bytes en lugar de rutas temporales.',
      },
      {
        title: 'Pruebas',
        description: 'Las pruebas unitarias, de widgets y de integración cubren la persistencia, la edición de planes y el registro de uso.',
      },
    ],
    screenshots: [
      '/images/projects/micloset/closet.png',
      '/images/projects/micloset/suggestions.png',
      '/images/projects/micloset/outfits.png',
      '/images/projects/micloset/outfit-detail.png',
      '/images/projects/micloset/add-clothing.png',
      '/images/projects/micloset/home.png',
    ],
    previewFit: 'contain',
    previewFrame: 'phone',
  },
  {
    name: 'Caprichos de Luna',
    description: 'Sitio web comercial para un emprendimiento de ropa, con contenido administrable, presentación de productos y canales de contacto.',
    technologies: ['JavaScript y JSX', 'React', 'Vite', 'CSS', 'Supabase'],
    status: 'Proyecto comercial',
    technicalDetails: [
      {
        title: 'Contenido editable',
        description: 'Los componentes de React separan la vitrina pública del panel de administración. Desde el panel se pueden editar productos, imágenes y enlaces sin modificar el código.',
      },
      {
        title: 'Actualización dinámica',
        description: 'Cuando Supabase notifica un cambio en la colección premium, la vitrina vuelve a consultar los productos y respeta el orden definido en el panel.',
      },
      {
        title: 'Contacto ante fallos',
        description: 'Si la consulta a Supabase falla o devuelve datos incompletos, los enlaces de Instagram y WhatsApp usan valores de respaldo locales.',
      },
    ],
    screenshots: [
      '/images/projects/caprichos-luna/home.png',
      '/images/projects/caprichos-luna/products.png',
      '/images/projects/caprichos-luna/luxury.png',
      '/images/projects/caprichos-luna/features.png',
      '/images/projects/caprichos-luna/about.png',
      '/images/projects/caprichos-luna/community.png',
      '/images/projects/caprichos-luna/mobile.png',
    ],
    previewFit: 'contain',
  },
];

export const projects: Project[] = [
  {
    name: 'Soluciones empresariales - EnergyACS / IMPOFUSION',
    type: 'Experiencia profesional',
    status: 'Práctica profesional finalizada',
    description: 'Soluciones móviles y web desarrolladas durante mi práctica profesional para digitalizar procesos industriales y comerciales.',
    technologies: ['Flutter', 'Drift / SQLite', 'Supabase', 'WordPress', 'PHP', 'MySQL'],
    technicalDetails: [
      {
        title: 'Trabajo sin conexión',
        description: 'En IMPUS FUSION, Drift y SQLite permiten guardar registros técnicos en el dispositivo y sincronizarlos con Supabase cuando vuelve la conexión.',
      },
      {
        title: 'Integración y permisos',
        description: 'Participé en el desarrollo de formularios y la integración de datos en el Portal de Créditos y el CRM. Trabajé en la validación de solicitudes y en los controles de acceso por usuario.',
      },
      {
        title: 'Calidad y documentación',
        description: 'En el entorno de desarrollo participé en migraciones, pruebas funcionales y documentación técnica de los cambios.',
      },
    ],
    screenshots: energyacsGallery.map((image) => image.src),
    screenshotLabels: energyacsGallery.map((image) => `${image.category} · ${image.title}`),
    solutionGallery: energyacsGallery,
    previewFit: 'contain',
    featured: true,
  },
  {
    name: 'CitaJusta', type: 'Proyecto Capstone',
    video: {
      src: '/videos/citajusta-presentacion.mp4',
      poster: '/videos/citajusta-portada.webp',
      subtitle: 'Presentación del proyecto de título.',
      duration: '3:40',
    },
    status: 'Proyecto de título finalizado',
    description: 'Plataforma de gestión de citas que integra búsqueda de disponibilidad, reservas y reasignación automática de cupos mediante listas de espera.',
    technologies: ['React', 'TypeScript', 'Tauri', 'NestJS', 'Prisma', 'PostgreSQL'],
    technicalDetails: [
      {
        title: 'Arquitectura del equipo',
        description: 'El monorepositorio reúne dos clientes en React, Vite y TypeScript: web y escritorio con Tauri. Ambos consumen una API REST modular en NestJS que accede a PostgreSQL mediante Prisma.',
      },
      {
        title: 'Mi aporte',
        description: 'Implementé la búsqueda por fecha y el inicio automático de la reasignación cuando una cancelación libera un cupo reutilizable.',
      },
      {
        title: 'Acceso institucional',
        description: 'Tras autenticar al usuario, la API comprueba sus permisos según el rol, la institución y la sede.',
      },
      {
        title: 'Reservas simultáneas',
        description: 'Las transacciones coordinan las reservas. Las pruebas automatizadas cubren cancelaciones y el caso de dos personas que solicitan el mismo cupo: se espera una reserva y un conflicto.',
        evidence: {
          label: 'Ver prueba de concurrencia en GitHub',
          url: 'https://github.com/torresmatias23/CitaJusta/blob/076c136274970176d1ed6bd87268d3b5a621a514/apps/api/test/e2e/appointments.e2e.test.mjs#L219',
        },
      },
    ],
    screenshots: [
      '/images/projects/citajusta/01-inicio-publico.png',
      '/images/projects/citajusta/07-busqueda-flexible-y-ubicacion.png',
      '/images/projects/citajusta/08-resultados-cupos-disponibles.png',
      '/images/projects/citajusta/09-confirmacion-reserva.png',
      '/images/projects/citajusta/10-mis-citas-agendada.png',
      '/images/projects/citajusta/11-lista-espera-ingreso.png',
      '/images/projects/citajusta/15-oferta-disponible-con-plazo.png',
      '/images/projects/citajusta/02-inicio-institucional.png',
      '/images/projects/citajusta/10-reportes-indicadores.png',
      '/images/projects/citajusta/11-auditoria.png',
    ],
    screenshotLabels: ['Inicio público', 'Filtros y ubicación', 'Horarios disponibles', 'Confirmación de reserva', 'Mis citas', 'Lista de espera', 'Oferta de atención', 'Panel institucional', 'Reportes', 'Auditoría'],
    previewFit: 'contain',
    repositoryUrl: 'https://github.com/torresmatias23/CitaJusta',
  },
  ...archivedProjects.filter((project) => !['Habita360', 'VoxIA'].includes(project.name)),
];
