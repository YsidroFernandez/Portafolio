# Portfolio (Vue 3 + Vite + TypeScript)

> Portfolio personal — Vue 3, Vite, TypeScript, Bootstrap 5, FontAwesome 5 y un servicio de contacto en Node.js.

![Vue](https://img.shields.io/badge/Vue.js-35495E?style=the-the-badge&logo=vue.js&logoColor=4FC08D) ![Node.js](https://img.shields.io/badge/Node.js-43853D?style=for-the-badge&logo=node.js&logoColor=white) ![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite)

## Características

- ✅ Vue 3.5 + Composition API (`<script setup>`) + TypeScript 6
- 🌙 Tema claro/oscuro con persistencia en cookie
- ⚡ Dev server de Vite con HMR
- 🧹 Type-check (`vue-tsc`) + ESLint en el pipeline de build
- 📱 Sección responsive: Home, About (educación y experiencia), Skills, Portfolio (proyectos), Contact, Footer
- 📨 Formulario de contacto: validación cliente + servidor
- 📩 Servicio de contacto: Node.js (Express + nodemailer) en `backend/`

## Estructura del proyecto

```
.
├── src/                 # Vue 3 + TypeScript
├── backend/             # Servicio de contacto (Node.js, Express, nodemailer)
├── api/contact/         # Función serverless de Vercel para el endpoint /api/contact
├── lang/                # Mensajes i18n (en, es)
└── info.js              # Datos del portfolio (migrado a src/info/ por scripts/gen-info.mjs)
```

## Instalación

```bash
npm install                        # frontend
cd backend && npm install          # backend
```

## Desarrollo

```bash
npm run dev      # Vite dev server → http://localhost:5173
```

## Build y verificación

```bash
npm run build        # vite build && vue-tsc --noEmit && eslint
npm run typecheck    # vue-tsc --noEmit
npm run lint         # eslint
```

## Servicio de contacto (Node.js)

El formulario de contacto se conecta a `POST /api/contact` en el backend:

```bash
cd backend
npm run start        # node src/index.ts → http://localhost:3000/api/contact
npm run dev          # with --watch
npm run typecheck    # tsc --noEmit
npm test             # unit + integration tests (incluye un SMTP sink real)
```

Variables de entorno para enviar emails (`backend/.env`, cargado automáticamente por el backend via `dotenv` — ver `backend/src/config.ts`):

```
PORT=3000
ALLOWED_ORIGINS=*
SMTP_HOST=smtp.yourprovider.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your-email@provider.com
SMTP_PASSWORD=your-app-password
CONTACT_FROM=noreply@yourdomain.com
CONTACT_TO=ysidrofernandez3012@gmail.com
```

`ALLOWED_ORIGINS` define los orígenes (separados por comas) desde los que el backend acepta peticiones del navegador (CORS). Por defecto `*`: se permite cualquier origen. Restríngelo si lo necesitas (ej: `ALLOWED_ORIGINS=https://portfolio.vercel.app`).

⚠️ **SMTP es obligatorio para enviar mensajes de contacto**: sin `SMTP_HOST`/`SMTP_USER`/`SMTP_PASSWORD` configurados, los mensajes fallan — el backend loguea el error real (ej: `ECONNREFUSED 127.0.0.1:587`) y devuelve 500 `Failed to send the message. Please try again.`. Copia `backend/.env.example` a `backend/.env` y completa tus credenciales (ej: Gmail: `SMTP_HOST=smtp.gmail.com`, `SMTP_PORT=587`, `SMTP_USER=tu@gmail.com`, `SMTP_PASSWORD=contraseña-de-app`). El backend avisa al iniciar si falta configuración SMTP.

Prueba manual del backend:

```bash
curl -X POST http://localhost:3000/api/contact \
  -H 'Content-Type: application/json' \
  -d '{"name":"Ysidro Fernández","email":"ysidro@example.com","message":"Hola desde curl."}'

# Inválido → 400
curl -X POST http://localhost:3000/api/contact \
  -H 'Content-Type: application/json' \
  -d '{"name":"","email":"no-es-un-email","message":"short"}'
```

## Deploy en Vercel

El proyecto se despliega en una sola app: el frontend (build de `dist/`) + la función serverless `api/contact` (en `/api/contact`).

1. Sube el repo a GitHub/GitLab/Bitbucket (o usa `vercel` CLI).
2. Conecta el repositorio en el dashboard de Vercel (proyecto: `portafolio`).
3. Las variables de entorno del backend (SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASSWORD, CONTACT_FROM, CONTACT_TO) se configuran en la página de ajustes del proyecto Vercel.

> Nota: el endpoint `/api/contact` aparece automáticamente porque Vercel despliega los archivos de `api/` como funciones serverless.

Alternativa (backend standalone): despliega `backend/` en cualquier host Node (Railway, Render, Fly, EC2) y apunta el frontend al servidor absoluto con `VITE_CONTACT_API_URL` (ej: `VITE_CONTACT_API_URL=https://tu-api.com/api/contact`).

## Formulario de contacto

Validación:

- **Cliente** (Vue): nombre (2–100 caracteres), email válido, mensaje (10–2000 caracteres). Los errores se muestran inline y se desactiva el botón mientras se envía.
- **Servidor** (Node.js): misma validación con `validator`; respuestas `400 {error}` (inválido), `200 {message}` (entregado), `500 {error}` (fallo al enviar).

Ejemplo de respuesta exitosa:

```json
{ "message": "Thanks! Message received." }
```

## Licencia

[MIT](LICENSE)
