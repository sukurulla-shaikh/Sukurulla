import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

function getSiteUrl() {
  const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL;
  const productionDomain = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  return new URL(configuredUrl ?? (productionDomain ? `https://${productionDomain}` : 'http://localhost:3000'));
}

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: getSiteUrl().toString(),
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
    },
  ];
}
