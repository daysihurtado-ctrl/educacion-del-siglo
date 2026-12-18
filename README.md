# Texto Paralelo · Educación del siglo XXI

Sitio del texto paralelo de la Escuela de Posgrado, UMA Centro Regional Sonsonate.

## Stack

| Pieza | Para qué |
|---|---|
| **Astro** | Genera HTML estático en el build. El navegador recibe páginas ya armadas y muy poco JS. |
| **Tailwind CSS v4** | Estilos con utilidades. Los colores y fuentes de la marca están en `@theme` (`src/styles/global.css`). |
| **GSAP + ScrollTrigger** | Animaciones: entrada de la portada, líneas de tiempo que se dibujan con el scroll, barras y parallax. |
| **Lenis** | Scroll suave con inercia. |
| **Fontsource** | Fuentes (Fraunces + Instrument Sans) servidas desde el propio sitio, sin depender de Google Fonts. |

## Estructura

```
src/
├─ data/contenido.ts      ← TODO el texto académico (única fuente de verdad)
├─ pages/index.astro      ← orden de las secciones
├─ layouts/Base.astro     ← <head>, cabecera, pie y carga del JS
├─ components/
│  ├─ Cover, UnitOpener, WeekHeader, Header, Toc, Footer
│  ├─ Block, Entry, Timeline, Callout, Subtitulo   ← piezas reutilizables
│  └─ semanas/Semana1…5.astro                      ← maquetación de cada semana
├─ scripts/motion.ts      ← toda la animación (mejora progresiva)
└─ styles/global.css      ← tokens de diseño + estilos de impresión
public/img/               ← logo (PNG transparente + JPEG original)
```

**Regla principal:** el contenido vive en `src/data/contenido.ts` y el diseño en `src/components`.
Para corregir un texto se edita solo el archivo de datos. Para cambiar el diseño se editan solo
los componentes, sin riesgo de alterar el contenido.

## Decisiones de diseño

- **Una sola página continua con índice lateral**, en lugar de pestañas ocultas. Así funcionan
  Ctrl+F e imprimir/guardar como PDF. Se conservan los mismos `id` (`#semana1`, `#unidad2`…),
  de modo que los enlaces viejos siguen funcionando.
- **Mejora progresiva:** el HTML ya trae todo el texto visible. El JS solo añade movimiento.
  Si el usuario activó "reducir movimiento" en su sistema, no hay animaciones.
- **Impresión:** `@media print` oculta la navegación, muestra todo el contenido y empieza
  cada Unidad en una página nueva.

## Comandos

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # genera dist/
```

En Vercel, `vercel.json` le indica que use Astro (`npm run build` → `dist`).
