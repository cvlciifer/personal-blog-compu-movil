# Personal Blog - Caleb Calfulaf

Un blog personal moderno y dinámico construido con Astro, diseñado como una landing page interactiva con animaciones de partículas y efectos de scroll reveal.

## Descripción

Este proyecto es un blog personal desarrollado como parte del curso de Computación Móvil en la UTEM. Presenta una experiencia de usuario moderna con animaciones fluidas, diseño responsivo y contenido enfocado en el desarrollo de software.

### Características Principales

- Landing page de una sola página con navegación suave
- Sistema de partículas animadas en el fondo con interacción del cursor
- Animaciones de scroll reveal desde diferentes direcciones
- Diseño completamente responsivo
- Modo oscuro automático según preferencias del sistema
- Cards con efectos hover y animaciones pulsantes
- Carrusel de proyectos con scroll horizontal
- Sección de blog con renderizado de markdown
- Optimizado para SEO

## Tecnologías Utilizadas

- **Astro 4.x** - Framework de generación de sitios estáticos
- **TypeScript** - Tipado estático para JavaScript
- **CSS Variables** - Sistema de temas personalizable
- **Markdown** - Formato de contenido para posts
- **Canvas API** - Sistema de partículas animadas
- **Intersection Observer API** - Detección de scroll para animaciones

## Requisitos Previos

- Node.js 18 o superior
- npm o yarn

## Instalación

1. Clonar el repositorio:
```bash
git clone https://github.com/cvlciifer/personal-blog-compu-movil.git
cd personal-blog-compu-movil
```

2. Instalar dependencias:
```bash
npm install
```

3. Iniciar el servidor de desarrollo:
```bash
npm run dev
```

4. Abrir el navegador en `http://localhost:4321`

## Estructura del Proyecto

```
personal-blog-compu-movil/
├── public/
│   ├── css/
│   │   └── style.css          # Estilos globales
│   ├── js/
│   │   ├── main.js            # Scripts principales
│   │   ├── theme.js           # Lógica de modo oscuro
│   │   └── lightbox.js        # Galería de imágenes
│   └── img/                   # Imágenes públicas
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── SiteHeader.astro
│   │   │   ├── FooterCopy.astro
│   │   │   └── ProfileCard.astro
│   │   └── islands/           # Componentes interactivos
│   ├── config/
│   │   ├── site.ts            # Configuración del sitio
│   │   ├── locales.ts         # Configuración de idiomas
│   │   └── types.ts           # Definiciones de tipos
│   ├── content/
│   │   ├── posts/
│   │   │   └── en/blog/
│   │   │       └── my-developer-journey.md
│   │   └── config.ts          # Esquema de contenido
│   ├── layouts/
│   │   ├── Layout.astro       # Layout base
│   │   ├── LandingPage.astro  # Layout principal de landing
│   │   └── Post.astro         # Layout de posts
│   ├── pages/
│   │   ├── [...page].astro    # Página principal
│   │   └── [lang]/            # Rutas multiidioma
│   └── lib/
│       ├── content.ts         # Utilidades de contenido
│       └── format.ts          # Formateadores
├── astro.config.mjs           # Configuración de Astro
├── package.json
└── tsconfig.json
```

## Configuración

### Personalizar Información del Sitio

Editar `src/config/site.ts`:

```typescript
export default {
  title: {
    en: 'Tu Nombre'
  },
  description: {
    en: 'Tu descripción'
  },
  author: {
    name: {
      en: 'Tu Nombre'
    },
    bio: {
      en: 'Tu biografía'
    },
    avatar: '/ruta/a/tu/avatar.jpg'
  },
  contactLinks: [
    {
      id: 'github',
      label: { en: 'GitHub' },
      url: 'https://github.com/tu-usuario',
      icon: '...'
    }
  ],
  projects: [
    {
      id: 'proyecto1',
      label: { en: 'Mi Proyecto' },
      url: 'https://tu-proyecto.com',
      icon: '...'
    }
  ]
}
```

### Agregar Contenido

1. Crear un nuevo archivo markdown en `src/content/posts/en/blog/`:

```markdown
---
title: 'Título del Post'
h1: Título Principal
description: 'Descripción breve'
date: '2025-12-09'
---

Tu contenido aquí...
```

2. El contenido se renderizará automáticamente con estilos.

### Personalizar Tema

Los colores y estilos se pueden modificar en las variables CSS de `public/css/style.css`:

```css
:root {
  --main-color: #333;
  --highlight-color: #eb861d;
  --main-bg: #ffffff;
  --secondary-bg: #f7f7f7;
  --context-bg: #ffffff;
  /* ... más variables */
}
```

## Scripts Disponibles

```bash
# Desarrollo
npm run dev

# Construcción para producción
npm run build

# Vista previa de la construcción
npm run preview

# Limpiar caché de Astro
npm run clean
```

## Despliegue

### GitHub Pages

1. Crear un repositorio en GitHub
2. Configurar `astro.config.mjs` con tu base URL:

```javascript
export default defineConfig({
  site: 'https://tu-usuario.github.io',
  base: '/nombre-repositorio'
})
```

3. Ejecutar el script de construcción:
```bash
npm run build
```

4. La carpeta `dist/` contiene los archivos estáticos listos para desplegar

5. Configurar GitHub Pages en la configuración del repositorio:
   - Settings > Pages
   - Source: Deploy from a branch
   - Branch: main (o tu rama de despliegue)
   - Folder: /dist

### Vercel

1. Importar el repositorio en Vercel
2. Framework Preset: Astro
3. Build Command: `npm run build`
4. Output Directory: `dist`
5. Deploy

### Netlify

1. Conectar el repositorio
2. Build command: `npm run build`
3. Publish directory: `dist`
4. Deploy

## Características Técnicas

### Sistema de Partículas

- 150 partículas animadas en el fondo
- Interacción con el cursor (repulsión a 150px de radio)
- Conexiones dinámicas entre partículas cercanas
- Canvas fixed con z-index optimizado
- Performance optimizado con requestAnimationFrame

### Animaciones de Scroll

- Intersection Observer API para detección eficiente
- 4 direcciones de animación: up, down, left, right
- Threshold de 15% de visibilidad
- Animaciones de una sola vez (no se repiten)

### Sistema de Cards Animadas

- Hover effects en todas las cards principales
- Animaciones pulsantes automáticas con delays secuenciales
- Stack de tecnologías con rotación de highlights cada 2s
- Proyectos en carrusel con elevación automática
- Contactos con deslizamiento lateral automático

## Optimizaciones

- Lazy loading de imágenes
- Componentes Astro para SSG
- CSS modular y scoped
- TypeScript para type safety
- Markdown compilado en build time

## Autor

Caleb Calfulaf
- GitHub: [@cvlciifer](https://github.com/cvlciifer)
- Estudiante de Ingeniería en Informática - UTEM
- Software Developer Jr en HF Solutions

## Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

## Recursos Adicionales

- [Documentación de Astro](https://docs.astro.build)
- [Astro Discord](https://astro.build/chat)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [MDN Web Docs](https://developer.mozilla.org/)

## Soporte

Para preguntas, problemas o sugerencias, por favor abrir un issue en el repositorio de GitHub.
   If you prefer to create a GitHub repository first:
   
   [![Use this template](https://img.shields.io/badge/Use%20this%20template-2ea44f?style=for-the-badge)](https://github.com/JustSereja/morethan-log-astro/generate)
   
   Then clone and set up:
   ```bash
   git clone https://github.com/[your-username]/[your-repo-name].git
   cd [your-repo-name]
   npm install
   ```
