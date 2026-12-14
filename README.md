# Portafolio — Javier Eduardo García Rivera (`javier.dev`)

Portafolio profesional bilingüe (**Español / Inglés**) desarrollado con **Next.js App Router**, **TypeScript**, **Tailwind CSS v4** y **Framer Motion**. Presenta proyectos en producción, servicios de desarrollo full-stack y ciberseguridad defensiva, credenciales verificables, reconocimientos y formulario de contacto con respaldo automático.

[![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=flat-square&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-149ECA?style=flat-square&logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

---

## Características principales

- **Internacionalización estática (`es` / `en`)**: portada en español en `/` (con redirección permanente desde `/es`) y versión en inglés en `/en` mediante `generateStaticParams` y `dynamicParams = false`.
- **Arquitectura centralizada de contenido**: todo el perfil, servicios, proyectos, certificaciones, reconocimientos, proceso de trabajo y textos por idioma viven tipados en [`src/data/portfolio.ts`](src/data/portfolio.ts).
- **UI moderna y accesible**: diseño Bento en el héroe, efectos interactivos (`Spotlight`, `Reveal`), galería de proyectos y modales para certificados y diplomas (`CertificateModal`), con enlace de salto al contenido (`skip-link`) y tipografías locales (`@fontsource-variable/plus-jakarta-sans` y `@fontsource-variable/jetbrains-mono`).
- **Formulario de contacto con envío vía Resend y fallback**:
  - Endpoint `POST /api/contact` con validación de origen (`sec-fetch-site`), tipo de contenido, límite de tamaño de petición (`12_000` bytes) y validación estricta de campos en [`src/lib/contact.ts`](src/lib/contact.ts).
  - Si `RESEND_API_KEY` y `CONTACT_FROM_EMAIL` están configurados, envía el correo mediante la API de Resend.
  - Si no están configurados, devuelve `{ status: "draft" }` y la interfaz genera un borrador listo para abrirse en el cliente de correo del visitante.
- **SEO técnico integrado**: metadatos Open Graph y Twitter por idioma, etiquetas `alternates` (`es-MX`, `en`, `x-default`), datos estructurados JSON-LD (`Person`), `robots.txt` y `sitemap.xml` dinámicos basados en `SITE_URL` o `VERCEL_PROJECT_PRODUCTION_URL`.
- **Importador de imágenes locales**: script en Node.js con `sharp` para normalizar, orientar automáticamente y convertir imágenes a PNG en `public/images/`, manteniendo ilustraciones de respaldo cuando algún archivo opcional no está presente.

---

## Stack tecnológico

| Área | Tecnologías |
| :--- | :--- |
| **Framework** | Next.js 16 (App Router, Turbopack), React 19 |
| **Lenguaje** | TypeScript 5.9 |
| **Estilos y UI** | Tailwind CSS v4, Framer Motion 12, Lucide React |
| **Tipografías** | `@fontsource-variable/plus-jakarta-sans`, `@fontsource-variable/jetbrains-mono` |
| **Procesamiento de imágenes** | Sharp |
| **Calidad de código** | ESLint 9 (`eslint-config-next/core-web-vitals`, `typescript`) |

---

## Estructura del proyecto

```text
portafolio-javier/
├── public/
│   ├── icon.svg                      # Ícono del sitio
│   └── images/                       # Imágenes de proyectos, diplomas y reconocimientos
├── scripts/
│   └── import-images.mjs             # Script de importación y conversión a PNG con sharp
├── src/
│   ├── app/
│   │   ├── [lang]/
│   │   │   ├── layout.tsx            # Layout, fuentes locales y metadatos por idioma
│   │   │   └── page.tsx              # Página principal y JSON-LD Schema
│   │   ├── api/contact/route.ts      # Endpoint POST para el formulario de contacto
│   │   ├── globals.css               # Estilos globales y tokens CSS
│   │   ├── robots.ts                 # Generación de robots.txt
│   │   └── sitemap.ts                # Generación de sitemap.xml
│   ├── components/                   # Secciones y componentes interactivos de UI
│   ├── data/
│   │   └── portfolio.ts              # Datos del perfil, proyectos, servicios y textos ES/EN
│   └── lib/
│       ├── contact.ts                # Validación y composición de mensajes de contacto
│       └── site.ts                   # Utilidades de idioma y resolución de origen (SITE_URL)
├── .env.example                      # Plantilla de variables de entorno
├── next.config.ts                    # Configuración de Next.js (rewrites/redirects/images)
└── package.json                      # Dependencias y scripts
```

---

## Requisitos previos

- **Node.js** `>= 20.9.0`
- **npm** (incluido con Node.js)

---

## Ejecución en local

1. **Clonar el repositorio e instalar dependencias:**

```bash
git clone https://github.com/Javierszn/Portafolio.git
cd Portafolio
npm ci
```

2. **Configurar variables de entorno (opcional):**

Copia `.env.example` a `.env.local` si deseas probar el dominio canónico o el envío de correos con Resend:

```bash
cp .env.example .env.local
```

3. **Iniciar el servidor de desarrollo:**

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) para la versión en español y [http://localhost:3000/en](http://localhost:3000/en) para la versión en inglés.

---

## Scripts disponibles

| Comando | Descripción |
| :--- | :--- |
| `npm run dev` | Inicia el servidor de desarrollo con Next.js. |
| `npm run build` | Ejecuta ESLint (`eslint .`) y compila la aplicación para producción (`next build`). |
| `npm run start` | Inicia la aplicación compilada en modo producción. |
| `npm run lint` | Ejecuta ESLint en todo el proyecto. |
| `npm run importar:imagenes` | Importa y convierte imágenes a PNG dentro de `public/images/`. |

---

## Variables de entorno

Definidas en [`.env.example`](.env.example):

| Variable | Requerida | Descripción |
| :--- | :--- | :--- |
| `SITE_URL` | Opcional | Origen público del sitio (sin ruta), por ejemplo `https://tudominio.com`. Define URLs canónicas, `alternates`, `sitemap.xml` y `robots.txt`. Si se omite en Vercel, usa `VERCEL_PROJECT_PRODUCTION_URL`. |
| `RESEND_API_KEY` | Opcional | API key de [Resend](https://resend.com/) para enviar correos desde `/api/contact`. |
| `CONTACT_FROM_EMAIL` | Opcional | Dirección remitente de un dominio verificado en Resend. |

> Si `RESEND_API_KEY` o `CONTACT_FROM_EMAIL` no están definidas, el formulario sigue funcionando generando un borrador (`mailto:`) en la aplicación de correo del visitante. El destinatario se toma de `profile.email` en [`src/data/portfolio.ts`](src/data/portfolio.ts).

---

## Personalización de contenido e imágenes

### Contenido
Edita [`src/data/portfolio.ts`](src/data/portfolio.ts) para actualizar:
- Datos personales, enlaces (`GitHub`, `LinkedIn`, correo) y métricas (`profile`)
- Servicios (`services`), proyectos (`projects`), certificaciones (`credentials`) y reconocimientos (`awards`)
- Etapas de trabajo (`process`) y textos de la interfaz en español e inglés (`copy`)

### Imágenes
Los activos esperados en `public/images/` son:
- `uniticket-expo.png`
- `uniticket-equipo.png`
- `ctf-ingehack.png`
- `cert-ccna.png`
- `cert-ehe.png`
- `reconocimiento-ehe-uaslp.png`

El proyecto detecta automáticamente qué archivos existen en `public/images/` al renderizar: muestra ilustraciones de respaldo si falta alguna imagen y habilita los modales de vista ampliada cuando el archivo está disponible.

Para importar imágenes automáticamente desde `Downloads/imagenesportafolio` (en Windows):

```powershell
npm.cmd run importar:imagenes
```

También puedes pasar una carpeta personalizada:

```powershell
npm.cmd run importar:imagenes -- "C:\ruta\a\tus\imagenes"
```

---

## Despliegue en Vercel

1. Importa el repositorio en [Vercel](https://vercel.com/) usando el preset de **Next.js**.
2. Configura `SITE_URL` si utilizas un dominio propio (de lo contrario Vercel provee `VERCEL_PROJECT_PRODUCTION_URL`).
3. *(Opcional)* Agrega `RESEND_API_KEY` y `CONTACT_FROM_EMAIL` en las variables de entorno del proyecto para activar el envío directo desde el formulario.

---

## Contacto

**Javier Eduardo García Rivera**  
- GitHub: [github.com/Javierszn](https://github.com/Javierszn)
- LinkedIn: [Javier Eduardo García Rivera](https://www.linkedin.com/in/javier-eduardo-garcia-rivera-991139352)
- Correo: `Javier.gariv@hotmail.com`
