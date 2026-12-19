/**
 * MAPA DE NAVEGACIÓN
 * -------------------------------------------------------------
 * El sitio pasó de "una página larga" a capítulos: cada entrada es
 * una ruta propia (/semana-1, /introduccion…). El ORDEN de esta lista
 * define el "Anterior / Siguiente", el índice y la barra móvil.
 */
export type Capitulo = {
  slug: string;   // ruta: /<slug>
  ancla: string;  // id antiguo (#semana1) → para redirigir enlaces viejos
  grupo: string;  // a qué parte pertenece (se muestra como kicker)
  corto: string;  // etiqueta compacta (barra móvil)
  titulo: string;
};

export const capitulos: Capitulo[] = [
  { slug: 'introduccion', ancla: 'introduccion', grupo: 'Preliminares', corto: 'Introducción', titulo: 'Introducción y Objetivos' },
  { slug: 'semana-1', ancla: 'semana1', grupo: 'Unidad I', corto: 'Semana 1', titulo: 'Paradigmas, Pilares UNESCO, EDS y Competencias' },
  { slug: 'semana-2', ancla: 'semana2', grupo: 'Unidad I', corto: 'Semana 2', titulo: 'Diagnóstico, FBC y Arquitecturas Dinámicas' },
  { slug: 'semana-3', ancla: 'semana3', grupo: 'Unidad II', corto: 'Semana 3', titulo: 'Innovación y Pedagogía Universitaria' },
  { slug: 'semana-4', ancla: 'semana4', grupo: 'Unidad II', corto: 'Semana 4', titulo: 'Evaluación de Competencias en Posgrado' },
  { slug: 'semana-5', ancla: 'semana5', grupo: 'Unidad III', corto: 'Semana 5', titulo: 'Diseño de Rúbricas en Educación Superior' },
  { slug: 'conclusion', ancla: 'conclusion', grupo: 'Cierre', corto: 'Conclusión', titulo: 'Conclusión y Bibliografía' },
];

export const href = (slug: string) => `/${slug}`;
/** id de semana (semana1) → ruta (/semana-1). */
export const hrefSemana = (id: string) => href(id.replace(/^semana(\d)$/, 'semana-$1'));
