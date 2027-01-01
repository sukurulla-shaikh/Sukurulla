import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

function getSiteUrl() {
  const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL;
  const productionDomain = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  return new URL(configuredUrl ?? (productionDomain ? `https://${productionDomain}` : 'http://localhost:3000'));
}

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: new URL('/sitemap.xml', getSiteUrl()).toString(),
  };
}
