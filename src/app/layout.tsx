import './globals.css';
import { Analytics } from '@vercel/analytics/next';
import type { Metadata } from 'next';

const productionDomain = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? (productionDomain ? `https://${productionDomain}` : 'http://localhost:3000');
const googleSiteVerification = process.env.GOOGLE_SITE_VERIFICATION;
const websiteSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ProfilePage',
      '@id': `${siteUrl}/#profile`,
      url: siteUrl,
      name: 'Sukurulla Shaikh | Senior Software Developer',
      isPartOf: { '@id': `${siteUrl}/#website` },
      mainEntity: { '@id': `${siteUrl}/#person` },
    },
    {
      '@type': 'WebSite',
      '@id': `${siteUrl}/#website`,
      url: siteUrl,
      name: 'Sukurulla Shaikh Portfolio',
      inLanguage: 'en-IN',
      publisher: { '@id': `${siteUrl}/#person` },
    },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  ...(googleSiteVerification
    ? { verification: { google: googleSiteVerification } }
    : {}),
  title: {
    default: 'Sukurulla Shaikh | Senior Software Developer',
    template: '%s | Sukurulla Shaikh',
  },
  description:
    'Sukurulla Shaikh is a Senior Software Developer in Navi Mumbai, building .NET applications, AI solutions, ERP and CRM platforms, and enterprise software.',
  keywords: [
    'Sukurulla Shaikh',
    'Senior Software Developer',
    '.NET Developer',
    'AI application development',
    'ERP developer',
    'CRM developer',
    'Navi Mumbai software developer',
  ],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'profile',
    url: '/',
    title: 'Sukurulla Shaikh | Senior Software Developer',
    description:
      'Senior Software Developer in Navi Mumbai specializing in .NET, AI, ERP, CRM, and enterprise applications.',
    siteName: 'Sukurulla Shaikh Portfolio',
    locale: 'en_IN',
  },
  twitter: {
    card: 'summary',
    title: 'Sukurulla Shaikh | Senior Software Developer',
    description:
      'Senior Software Developer in Navi Mumbai specializing in .NET, AI, ERP, CRM, and enterprise applications.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteSchema).replace(/</g, '\\u003c'),
          }}
        />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
