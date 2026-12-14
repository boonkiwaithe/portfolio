/**
 * Site-wide text and links. Edit here; every page reads from this file.
 * Spanish (/es) will get a sibling object later.
 */
export const site = {
  name: 'Carlos Waithe',
  role: 'Creative Video Producer',
  location: 'Buenos Aires',
  title: 'Carlos Waithe — Creative Video Producer',
  description:
    'Creative video producer in Buenos Aires. Concept, storyboard, edit and motion for brands and tech companies.',
  headline: 'From the first idea to the final cut.',
  intro:
    'I like to get involved early — figuring out what a video actually needs before anything gets built. Concept, storyboard, edit and motion for brands and tech companies.',
  about: [
    "I'm Carlos, a creative video producer based in Buenos Aires, working in Spanish and English. I studied Image and Sound Design at the University of Buenos Aires.",
    '[2–3 lines: how you work — concept and storyboard before the edit, time on set, AI tools where they help.]',
  ],
  email: 'carlosewaithe@gmail.com',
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
};
