/**
 * Site-wide text and links. Edit here; every page reads from this file.
 * Spanish copy for /es lives in `es` below.
 */
export const site = {
  name: 'Carlos Waithe',
  role: 'Video Producer & Editor',
  location: 'Buenos Aires',
  title: 'Carlos Waithe — Video Producer & Editor',
  description:
    'Video producer and editor based in Buenos Aires. Concept, storyboard, edit and motion for brands and teams.',
  headline: 'Video producer and editor based in Buenos Aires.',
  intro:
    'I help brands and teams figure out what a video needs to say, and how to say it, from the first idea to the final cut.',
  about: [
    "I'm Carlos, a video producer and editor from Caracas, living in Buenos Aires.",
    "I got into this through photography. I spent years taking pictures before I picked up a video camera, and later moved to Buenos Aires to study Image and Sound Design at UBA. These days most of my work happens in post, but I still think like someone who's been on set. When we're planning a shoot, I'm already thinking about what the edit is going to need.",
    "The part I enjoy most is figuring out how to make an idea work on screen. How do we explain this product? What's the clearest way to show it? I like bringing options to the table, and when something isn't working, I try to come up with a fix, not just the problem.",
    "I've worked with agencies, brands, YouTube channels and startups, in English and Spanish: from campaign recaps for Acne Studios and Spotify to product launches for tech companies and lessons for PHLEARN's YouTube channel.",
    "If you have something in mind, even if it's still rough, write to me. I'm happy to talk it through.",
  ],
  email: 'hola@carloswaithe.com',
  links: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/carloswaithe/' },
    // { label: 'Vimeo', href: 'https://vimeo.com/...' },
  ],
  /** Set to '/cv.pdf' once public/cv.pdf exists. */
  cv: null as string | null,
  /** Showreel. Leave id empty until uploaded. */
  showreel: { provider: 'vimeo', id: '', aspect: '16:9' } as const,
  /** Muted autoplay loop for the hero, e.g. '/hero-loop.mp4' (keep under ~20 MB). */
  heroLoop: null as string | null,
  /** Cloudflare Stream customer subdomain code, needed only if provider "stream" is used. */
  streamCustomerCode: '7jj9vb4omuu1rzo5',
  /** Spanish (neutral, with "tú"). */
  es: {
    role: 'Productor y editor de video',
    title: 'Carlos Waithe — Productor y editor de video',
    description:
      'Productor y editor de video en Buenos Aires. Concepto, storyboard, edición y motion para marcas y equipos.',
    headline: 'Productor y editor de video en Buenos Aires.',
    intro:
      'Ayudo a marcas y equipos a definir qué tiene que decir un video y cómo decirlo, desde la primera idea hasta el corte final.',
    about: [
      'Soy Carlos, productor y editor de video. Soy de Caracas y vivo en Buenos Aires.',
      'Llegué a esto por la fotografía. Pasé años tomando fotos antes de empezar a filmar, y después me mudé a Buenos Aires para estudiar Diseño de Imagen y Sonido en la UBA. Hoy la mayor parte de mi trabajo pasa en la posproducción, pero sigo pensando como alguien que estuvo en el set. Cuando planeamos un rodaje, ya estoy pensando en lo que va a necesitar la edición.',
      'Lo que más disfruto es encontrar la forma de que una idea funcione en pantalla. ¿Cómo explicamos este producto? ¿Cuál es la manera más clara de mostrarlo? Me gusta llegar con opciones, y cuando algo no funciona, trato de traer una solución, no solo el problema.',
      'He trabajado con agencias, marcas, canales de YouTube y startups, en inglés y en español: desde videos resumen de campañas para Acne Studios y Spotify hasta lanzamientos de producto para empresas de tecnología y lecciones para el canal de YouTube de PHLEARN.',
      'Si tienes algo en mente, aunque todavía no esté del todo definido, escríbeme. Con gusto lo conversamos.',
    ],
  },
};
