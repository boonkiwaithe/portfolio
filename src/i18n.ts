/**
 * Interface strings and helpers for the two languages.
 * English lives at /, Spanish (neutral, with "tú") at /es/.
 * Per-project Spanish copy lives in each content file under `es:`.
 */
import type { CollectionEntry } from 'astro:content';
import type { Video } from './lib/video';

export type Lang = 'en' | 'es';
export const langs: Lang[] = ['en', 'es'];

export const ui = {
  en: {
    skip: 'Skip to content',
    nav: { work: 'Work', production: 'Production', about: 'About', contact: 'Contact' },
    langLabel: 'Language',
    contact: 'Contact',
    about: 'About',
    writeToMe: 'Write to me',
    cv: 'Download CV (PDF)',
    allWork: 'All work',
    allProduction: 'All production',
    next: 'Next',
    nextLabel: 'Next project',
    play: 'Play',
    closePlayer: 'Close player',
    soon: 'Video coming soon',
    films: (n: number) => (n === 1 ? '1 film' : `${n} films`),
    categories: {
      campaign: 'Campaign recaps',
      tech: 'Tech & product',
      education: 'Education',
      events: 'Events',
      social: 'Social & e-commerce',
    },
    production: {
      title: 'Production — Carlos Waithe',
      description: 'Production assistant credits on commercial shoots in Buenos Aires.',
      eyebrow: 'Production',
      heading: 'On set.',
      lede: ['Commercial shoots in Buenos Aires where I worked as a production assistant. These are credits for the set, not edits of mine. My editing work is on the ', 'Work', ' page.'],
      group: 'Production assistant',
      aria: 'Production credits',
      roleNote: 'My role: production assistant on set. Not edited by me.',
    },
  },
  es: {
    skip: 'Saltar al contenido',
    nav: { work: 'Trabajos', production: 'Producción', about: 'Sobre mí', contact: 'Contacto' },
    langLabel: 'Idioma',
    contact: 'Contacto',
    about: 'Sobre mí',
    writeToMe: 'Escríbeme',
    cv: 'Descargar CV (PDF)',
    allWork: 'Todos los trabajos',
    allProduction: 'Toda la producción',
    next: 'Siguiente',
    nextLabel: 'Siguiente proyecto',
    play: 'Reproducir',
    closePlayer: 'Cerrar reproductor',
    soon: 'Video próximamente',
    films: (n: number) => (n === 1 ? '1 video' : `${n} videos`),
    categories: {
      campaign: 'Recaps de campaña',
      tech: 'Tecnología y producto',
      education: 'Educación',
      events: 'Eventos',
      social: 'Social y e-commerce',
    },
    production: {
      title: 'Producción — Carlos Waithe',
      description: 'Créditos como asistente de producción en rodajes publicitarios en Buenos Aires.',
      eyebrow: 'Producción',
      heading: 'En el set.',
      lede: ['Rodajes publicitarios en Buenos Aires en los que trabajé como asistente de producción. Son créditos de set, no ediciones mías. Mi trabajo de edición está en la sección ', 'Trabajos', '.'],
      group: 'Asistente de producción',
      aria: 'Créditos de producción',
      roleNote: 'Mi rol: asistente de producción en el set. No lo edité yo.',
    },
  },
} as const;

/** Spanish names for roles. Anything missing falls back to the English. */
const rolesEs: Record<string, string> = {
  Edit: 'Edición',
  Motion: 'Motion',
  Concept: 'Concepto',
  Idea: 'Idea',
  Script: 'Guion',
  Storyboard: 'Storyboard',
  'AI image generation': 'Generación de imágenes con IA',
  'Interview design': 'Diseño de entrevista',
  'Remote direction': 'Dirección remota',
  Color: 'Color',
  Sound: 'Sonido',
  'Sound design': 'Diseño sonoro',
  'Screen capture': 'Captura de pantalla',
  'AI voiceover': 'Voz en off con IA',
  'Production assistant': 'Asistente de producción',
};

/** Prefix a site path for a language: path('es', '/work/x/') → '/es/work/x/'. */
export const path = (lang: Lang, p: string) => (lang === 'es' ? `/es${p}` : p);

/** The same page in the other language. */
export function counterpart(pathname: string, to: Lang): string {
  const bare = pathname.replace(/^\/es(?=\/|$)/, '') || '/';
  return path(to, bare);
}

export const langOf = (pathname: string): Lang => (/^\/es(\/|$)/.test(pathname) ? 'es' : 'en');

/** A project's copy in the requested language. */
export function localize(entry: CollectionEntry<'work'>, lang: Lang) {
  const d = entry.data;
  const es = lang === 'es' ? d.es : undefined;
  const videos: Video[] = d.videos.map((v, i) => ({ ...v, label: es?.labels?.[i] ?? v.label }));
  return {
    title: es?.title ?? d.title,
    summary: es?.summary ?? d.summary,
    tagline: es?.tagline ?? d.tagline,
    clientAbout: es?.clientAbout ?? d.clientAbout,
    roles: lang === 'es' ? d.roles.map((r) => rolesEs[r] ?? r) : d.roles,
    agency: es && d.agency ? d.agency.replace(' for ', ' para ') : d.agency,
    /** Spanish body as paragraphs; undefined means render the English markdown. */
    body: es?.body?.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean),
    videos,
  };
}

/** Ordered lists for the detail pages, shared by both languages. */
export const categoryOrder = ['campaign', 'tech', 'education', 'events', 'social'];
export function sortWork(list: CollectionEntry<'work'>[]) {
  return list.sort(
    (a, b) =>
      categoryOrder.indexOf(a.data.category ?? '') - categoryOrder.indexOf(b.data.category ?? '') || a.data.order - b.data.order,
  );
}
