import type { MetadataRoute } from 'next';

const SITE_URL = 'https://naturabioyas.fr';

// Ajoute ici chaque nouvel article ou nouvelle page publique.
const pages: { path: string; priority: number }[] = [
  { path: '/', priority: 1 },
  { path: '/blog', priority: 0.9 },
  { path: '/blog/reveil-4h-du-matin-menopause', priority: 0.8 },
  { path: '/blog/charge-mentale-sans-culpabilite', priority: 0.8 },
  { path: '/bilan', priority: 0.7 },
  { path: '/guides/anxiete-stress', priority: 0.6 },
  { path: '/guides/aliments-symptomes', priority: 0.6 },
  { path: '/avertissement-sante', priority: 0.3 },
  { path: '/mentions-legales', priority: 0.2 },
  { path: '/confidentialite', priority: 0.2 },
  { path: '/cgv', priority: 0.2 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return pages.map(({ path, priority }) => ({
    url: `${SITE_URL}${path}`,
    lastModified: now,
    changeFrequency: path.startsWith('/blog') ? 'weekly' : 'monthly',
    priority,
  }));
}
