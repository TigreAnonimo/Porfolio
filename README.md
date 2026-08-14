# Portfolio — Jesús Díaz Tejeda

Portfolio profesional de Jesús Díaz Tejeda, Desarrollador Web Full Stack.

## Tecnologías

- React 19
- TypeScript
- Vite

## Desarrollo local

```bash
npm install
npm run dev
```

Abre [http://localhost:5173](http://localhost:5173) en tu navegador.

## Build para producción

```bash
npm run build
npm run preview
```

## Despliegue

El proyecto se puede desplegar en Vercel, Netlify o GitHub Pages. Solo necesitas conectar el repositorio y configurar el comando de build (`npm run build`) y la carpeta de salida (`dist`).

## Estructura

```
src/
├── components/     # Componentes de la UI
├── data/           # Datos del portfolio (CV, proyectos, etc.)
├── App.tsx
├── main.tsx
└── index.css
```

Para actualizar el contenido del portfolio, edita `src/data/portfolio.ts`.
