import type { Metadata } from 'next';
import '@/styles/globals.css';
import { LanguageProvider } from '@/context/LanguageContext';
import { HydrationFix } from '@/components/HydrationFix';
import { AnalyticsTracker } from '@/components/AnalyticsTracker';
import { prisma } from '@/lib/prisma';

export async function generateMetadata(): Promise<Metadata> {
  try {
    const seo = await prisma.seoSettings.findUnique({
      where: { id: 'default' }
    });

    const title = seo?.metaTitleEn || 'Leticia Arinbi — Portfolio | Product Owner & UI/UX Designer';
    const description = seo?.metaDescEn || 'Personal portfolio of Leticia Arinbi — Information Management Student, Product Owner, Data Analyst & UI/UX Designer.';
    const keywords = seo?.keywords ? seo.keywords.split(',').map((k) => k.trim()) : ['Leticia Arinbi', 'Portfolio', 'Product Owner', 'Data Analyst', 'UI/UX Designer'];
    const ogImg = seo?.ogImage || '/assets/images/profile.png';
    const canonical = seo?.canonicalUrl || 'https://leticiaarinbi.com';

    return {
      metadataBase: new URL(canonical),
      title,
      description,
      keywords,
      authors: [{ name: seo?.authorName || 'Leticia Arinbi' }],
      alternates: {
        canonical
      },
      icons: {
        icon: '/favicon.ico',
        shortcut: '/favicon.ico',
        apple: '/icon.png'
      },
      openGraph: {
        title: seo?.ogTitleEn || title,
        description: seo?.ogDescEn || description,
        url: canonical,
        siteName: 'Leticia Arinbi Portfolio',
        type: 'website',
        images: [
          {
            url: ogImg,
            width: 1200,
            height: 630,
            alt: title
          }
        ]
      },
      twitter: {
        card: 'summary_large_image',
        title: seo?.ogTitleEn || title,
        description: seo?.ogDescEn || description,
        creator: seo?.twitterHandle || '@leticiaarinbi',
        images: [ogImg]
      }
    };
  } catch {
    return {
      metadataBase: new URL('https://leticiaarinbi.com'),
      title: 'Leticia Arinbi — Portfolio',
      description: 'Personal portfolio of Leticia Arinbi — Information Management Student, Product Owner, Data Analyst & UI/UX Designer.'
    };
  }
}

export default async function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Leticia Arinbi',
    jobTitle: 'Product Owner, Data Analyst & UI/UX Designer',
    url: 'https://leticiaarinbi.com',
    sameAs: [
      'https://www.linkedin.com/in/leticiaarinbi/',
      'https://github.com/leticiaarinbi'
    ]
  };

  return (
    <html lang="en" suppressHydrationWarning data-scroll-behavior="smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body suppressHydrationWarning>
        <HydrationFix />
        <AnalyticsTracker />
        <LanguageProvider>
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
