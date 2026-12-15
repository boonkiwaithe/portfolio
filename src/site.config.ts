/**
 * Site-wide text and links. Edit here; every page reads from this file.
 * Spanish (/es) will get a sibling object later.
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
    'I help brands and teams figure out what a video needs to say, and then I make it: concept, storyboard, edit and motion.',
  about: [
    "I'm Carlos, a video producer and editor from Caracas, living in Buenos Aires.",
    "I got into this through photography. I spent years taking pictures before I picked up a video camera, and later moved to Buenos Aires to study Image and Sound Design at UBA. These days most of my work happens in post, but I still think like someone who's been on set. When we're planning a shoot, I'm already thinking about what the edit is going to need.",
    "The part I enjoy most is figuring out how to make an idea work on screen. How do we explain this product? What's the clearest way to show it? I like bringing options to the table, and when something isn't working, I try to come with a fix, not just the problem.",
    "I've worked with agencies, brands, YouTube channels and startups, in English and Spanish: from campaign recaps for Acne Studios and Spotify to product launches for tech companies and lessons for PHLEARN's YouTube channel.",
    "If you have something in mind, even if it's still rough, write to me. I'm happy to talk it through.",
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
