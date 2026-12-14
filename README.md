# Portafolio — Javier Eduardo García Rivera

Portafolio web en español e inglés construido con Next.js App Router, TypeScript, Tailwind CSS y Framer Motion. Reúne proyectos en producción, servicios de desarrollo full-stack y seguridad defensiva, certificaciones, reconocimientos y formulario de contacto.

## Stack

- Next.js 16 (App Router) y React 19
- TypeScript 5.9
- Tailwind CSS v4, Framer Motion y Lucide React
- Tipografías locales con `@fontsource-variable/plus-jakarta-sans` y `@fontsource-variable/jetbrains-mono`
- Sharp para optimización e importación de imágenes

## Qué incluye

- **Rutas bilingües estáticas (`es` / `en`)**: la raíz `/` sirve la versión en español (con redirección permanente desde `/es`) y `/en` la versión en inglés, generadas de forma estática en `src/app/[lang]/`.
- **Contenido centralizado**: perfil, proyectos, servicios, credenciales, reconocimientos y textos por idioma en [`src/data/portfolio.ts`](src/data/portfolio.ts).
- **Contacto vía Resend o borrador local**: `POST /api/contact` valida los campos y el origen de la petición; si `RESEND_API_KEY` y `CONTACT_FROM_EMAIL` están definidos envía el correo con Resend, y si faltan devuelve un estado `draft` para abrir el mensaje en el cliente de correo del visitante.
- **SEO técnico**: metadatos Open Graph y Twitter por idioma, etiquetas `alternates` (`es-MX`, `en`, `x-default`), JSON-LD `Person`, `sitemap.xml` y `robots.txt`.

## Ejecutar en local

Requiere Node.js `>= 20.9.0`.

```bash
git clone https://github.com/Javierszn/Portafolio.git
cd Portafolio
npm ci
npm run dev
```

Abre `http://localhost:3000` para español y `http://localhost:3000/en` para inglés.

Otros scripts disponibles en `package.json`:

- `npm run lint` — revisa el código con ESLint.
- `npm run build` — ejecuta `eslint .` y genera el build de producción con `next build`.
- `npm run start` — levanta el servidor en modo producción.
- `npm run importar:imagenes` — importa y convierte imágenes a PNG dentro de `public/images/`.

## Variables de entorno

Puedes copiar [`.env.example`](.env.example) a `.env.local` para configurar las variables opcionales:

- `SITE_URL`: origen público del sitio sin ruta (por ejemplo `https://tudominio.com`). Define URLs canónicas, `alternates`, `sitemap.xml` y `robots.txt`. En Vercel, si se omite, se usa `VERCEL_PROJECT_PRODUCTION_URL`.
- `RESEND_API_KEY`: clave de API de Resend para enviar mensajes desde `/api/contact`.
- `CONTACT_FROM_EMAIL`: remitente perteneciente a un dominio verificado en Resend.

Si no se configuran las variables de Resend, el formulario genera un enlace `mailto:` dirigido al correo definido en `profile.email` dentro de [`src/data/portfolio.ts`](src/data/portfolio.ts).

## Contenido e imágenes

Para modificar proyectos, servicios, certificaciones o enlaces, edita [`src/data/portfolio.ts`](src/data/portfolio.ts).

Las imágenes esperadas en `public/images/` son:

- `uniticket-expo.png`
- `uniticket-equipo.png`
- `ctf-ingehack.png`
- `cert-ccna.png`
- `cert-ehe.png`
- `reconocimiento-ehe-uaslp.png`

Si falta algún archivo, el sitio muestra ilustraciones de respaldo y activa los modales automáticamente cuando encuentra la imagen correspondiente. Para importar los archivos en Windows desde `Downloads/imagenesportafolio` (o desde otra carpeta pasando la ruta después de `--`):

```powershell
npm.cmd run importar:imagenes
```

## Despliegue en Vercel

Importa el repositorio en Vercel con el preset de Next.js. Configura `SITE_URL` si usas dominio propio, y agrega `RESEND_API_KEY` junto con `CONTACT_FROM_EMAIL` en caso de querer envío directo desde el formulario.
