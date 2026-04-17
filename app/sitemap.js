const SITE = 'https://papiersfaciles.com';

const STATIC_ROUTES = [
  { path: '/', priority: 1.0, freq: 'weekly' },
  { path: '/comment-ca-marche', priority: 0.9, freq: 'monthly' },
  { path: '/tarifs', priority: 0.9, freq: 'monthly' },
  { path: '/faq', priority: 0.8, freq: 'monthly' },
  { path: '/contact', priority: 0.5, freq: 'yearly' },
  { path: '/mentions-legales', priority: 0.3, freq: 'yearly' },
  { path: '/cgu', priority: 0.3, freq: 'yearly' },
];

const GUIDE_ROUTES = [
  '/guide',
  '/guide/comprendre-avis-imposition',
  '/guide/mise-en-demeure-que-faire',
  '/guide/remplir-declaration-caf',
  '/guide/comprendre-bulletin-de-paie',
  '/guide/comprendre-bail-habitation',
  '/guide/courrier-urssaf-que-faire',
  '/guide/releve-charges-copropriete',
  '/guide/contester-facture',
  '/guide/formulaire-mdph',
  '/guide/augmentation-loyer',
];

export default function sitemap() {
  const now = new Date();
  return [
    ...STATIC_ROUTES.map((r) => ({
      url: `${SITE}${r.path}`,
      lastModified: now,
      changeFrequency: r.freq,
      priority: r.priority,
    })),
    ...GUIDE_ROUTES.map((path) => ({
      url: `${SITE}${path}`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.7,
    })),
  ];
}
