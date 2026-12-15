# Portafolio Profesional | Matías Torres

Soy desarrollador de software y egresado de Ingeniería en Informática de Duoc UC (2026). Aprobé todas las asignaturas, finalicé mi proyecto de título y completé las 360 horas de práctica profesional. Mi título profesional está en trámite.

## Sitio Web

El portafolio está disponible en:

https://matias-torres-portafolio.vercel.app

## Repositorio

https://github.com/torresmatias23/matias-torres-portafolio

## Secciones Del Portafolio

- Inicio
- Sobre mí
- Experiencia profesional
- Resumen profesional
- Formación técnica
- Qué puedo aportar
- Cómo trabajo
- Proyectos destacados
- Tecnologías
- CV
- Contacto

## Proyectos Destacados

### EnergyACS / IMPOFUSION

Durante mi práctica participé en soluciones móviles y web para procesos industriales y comerciales. Trabajé en persistencia local con Drift y SQLite, integración con Supabase, validaciones, migraciones y pruebas funcionales en desarrollo.

### CitaJusta

Proyecto de título finalizado, desarrollado en equipo. Los clientes web y de escritorio comparten una API REST en NestJS con Prisma y PostgreSQL. Implementé la búsqueda por fecha y el inicio automático de la reasignación de cupos tras una cancelación.

El [repositorio público de CitaJusta](https://github.com/torresmatias23/CitaJusta) incluye una [prueba de concurrencia](https://github.com/torresmatias23/CitaJusta/blob/076c136274970176d1ed6bd87268d3b5a621a514/apps/api/test/e2e/appointments.e2e.test.mjs#L219) que solicita el mismo cupo para dos personas y espera una sola reserva. La tarjeta incluye también la presentación del proyecto y su galería.

### BYV.STOREEE

Catálogo de streetwear desarrollado con Next.js y Supabase. El panel gestiona productos, variantes y lanzamientos. Al cambiar imágenes, conserva los archivos anteriores hasta confirmar la actualización en PostgreSQL.

[Ver demo en Vercel](https://byv-storeee.vercel.app)

### MiCloset

Aplicación Flutter con persistencia local en Hive. El motor de recomendaciones compara las prendas de cada propuesta mediante la distancia de Jaccard. El calendario distingue los planes del historial de uso.

### Caprichos de Luna

Sitio comercial en React, JavaScript y JSX con Vite, CSS y Supabase. La vitrina se actualiza mediante suscripciones y mantiene enlaces de contacto locales si falla la consulta remota.

## Arquitectura del portafolio

Aplicación de una sola página con React 18, TypeScript, Vite 6 y Tailwind CSS 3.
Vite genera el sitio estático en `dist/`. El portafolio no requiere una base de datos
ni credenciales para ejecutarse.

- `src/App.tsx` organiza las secciones. `src/components/layout`, `sections` y `ui` separan navegación, contenido y componentes reutilizables.
- `src/data/` contiene el perfil, las tecnologías, los proyectos y el manifiesto de imágenes de EnergyACS.
- `public/` contiene los recursos que Vite copia al build, incluso si no están enlazados. No colocar allí borradores, credenciales ni capturas en revisión. Los originales privados se conservan fuera de esta carpeta.

La imagen del Hero se precarga y el sitio usa fuentes del sistema. Las capturas
se cargan de forma diferida. El reproductor de CitaJusta se monta al abrir el
diálogo con `preload="none"`, sin reproducción automática. Al cerrar se pausa y
se libera la fuente. El detalle técnico usa `details` y `summary`; las galerías
admiten teclado, cierre con Escape y retorno del foco. Los estilos respetan la
preferencia de movimiento reducido.

## Tecnologías del perfil y los proyectos

### Frontend

Next.js, React, TypeScript, JavaScript, HTML, CSS, Tailwind CSS, Vite.

### Mobile

Flutter, Dart, React Native, Expo, diseño responsive.

### Backend Y Datos

Node.js, Python, FastAPI, Django, Supabase, APIs REST, WebSockets, JWT, autenticación, Storage, SQL, PostgreSQL, MySQL.

### Datos, Cloud E IA

Big Data, análisis de datos, Power BI, Looker Studio, BigQuery, Google Cloud, automatización e IA aplicada.

### Herramientas

Git, GitHub, VS Code, Figma, Vercel, Netlify, npm.

## Instalación local

Usar Node.js 24 y npm. Desde la raíz del repositorio:

```bash
npm ci
npm run dev
```

Abrir la URL que imprime Vite. Para revisar el resultado de producción:

```bash
npm run build
npm run preview
```

## Comprobaciones

| Comando | Alcance |
| --- | --- |
| `npm run lint` | ESLint para TypeScript y React Hooks, sin advertencias permitidas. |
| `npm run format` | Aplica Prettier al código y las configuraciones seleccionadas. |
| `npm run format:check` | Comprueba el formato sin escribir. El alcance se limita en `.prettierignore`. |
| `npm run typecheck` | Comprueba la aplicación, las configuraciones y las pruebas con TypeScript. |
| `npm run test` | Vitest en modo interactivo durante el desarrollo. |
| `npm run test:run` | Una ejecución de las pruebas con Vitest, Testing Library y jsdom. |
| `npm run build` | Comprueba tipos y genera `dist/`. |
| `npm run test:e2e` | Playwright contra el build local, en cuatro tamaños de pantalla. |
| `npm audit` | Consulta los avisos de seguridad de las dependencias. |

Para las pruebas E2E se necesita Google Chrome estable instalado (canal
`chrome`, con H.264 y AAC). Ejecutar `npm run build` y después
`npm run test:e2e` con el puerto 4173 libre. Playwright inicia y detiene
su propio servidor de vista previa. Las pruebas bloquean solicitudes de la
página a otros orígenes y no necesitan servicios externos.

## Integración continua

[CI](.github/workflows/ci.yml) se configura para cada push y pull request.
Usa Ubuntu 24.04, Node.js 24, caché de npm, `npm ci` y permisos de lectura.
Ejecuta lint, formato, tipos, pruebas unitarias y build; comprueba Chrome
antes de ejecutar Playwright. No publica el sitio ni sustituye a Vercel.
La primera ejecución remota está pendiente. La protección de ramas y las
condiciones de despliegue se configuran por separado en GitHub y Vercel.

## Validación local del 14 de diciembre de 2026

Node.js 24.11.0, React 18.3.1, TypeScript 5.9.3 y Vite 6.4.6, con instalación
limpia del lockfile. ESLint, Prettier, TypeScript y el build finalizaron sin
errores. `npm audit` pasó de 7 avisos iniciales a 0 conocidos en esta revisión.

- Vitest: 5 pruebas satisfactorias y 0 fallos. Incluyen datos y recursos, tarjetas, detalles técnicos, CV, menú y alternativa ante errores de video.
- Playwright: 20 casos satisfactorios y 0 fallos. Cinco recorridos en Chrome por cada tamaño: 1440 × 960, 768 × 1024, 390 × 844 y 360 × 800. Se comprobó navegación, foco, galerías, detalles, descarga del CV, reproducción y cierre del video, sin solicitudes del MP4 antes de reproducir.
- Lighthouse 13.8.0, perfil móvil, Chrome 159, build en localhost: rendimiento 100, accesibilidad 100, buenas prácticas 100 y SEO 100. FCP y LCP: 0,76 s; TBT: 0 ms; CLS: 0; Speed Index: 1,04 s. JavaScript: 63,12 kB gzip según Vite.

Para repetir la auditoría, servir el build con `npm run preview` y ejecutar
en otra terminal `npx lighthouse@13.8.0 http://localhost:4173/ --only-categories=performance,accessibility,best-practices,seo --output=html --output-path=./portfolio.report.html --chrome-flags="--headless=new"`.
Usar la URL de la vista previa si el puerto es distinto. El informe es local.
Las puntuaciones de laboratorio varían con el entorno y no certifican accesibilidad
completa. El PNG del Hero (1,46 MB) concentra la mayor parte de la transferencia
inicial. El video de CitaJusta aún no tiene subtítulos.

## Objetivo Del Proyecto

Este portafolio reúne mi formación técnica, experiencia en desarrollo de software, proyectos destacados, CV y datos de contacto. Finalicé mi práctica profesional en EnergyACS SpA / IMPOFUSION en octubre de 2026 y tengo disponibilidad inmediata para incorporarme a un equipo como desarrollador de software junior.

## Autor

Matías Andrés Torres Troncoso  
Egresado de Ingeniería en Informática, Duoc UC (2026)
