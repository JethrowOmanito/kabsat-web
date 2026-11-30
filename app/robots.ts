import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/', disallow: '/api/' },
    sitemap: 'https://www.kabsatlaunion.com.ph/sitemap.xml',
    host: 'https://www.kabsatlaunion.com.ph',
  };
}
