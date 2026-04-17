export default function robots() {
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: ['/api/'] },
    ],
    sitemap: 'https://papiersfaciles.com/sitemap.xml',
    host: 'https://papiersfaciles.com',
  };
}
