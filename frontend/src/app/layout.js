import './globals.css';

function getSiteUrl() {
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return process.env.NEXT_PUBLIC_SITE_URL;
  }
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`;
  }
  return 'http://localhost:3000';
}

export const viewport = {
  themeColor: '#142D4E',
};

export const metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: 'Swiftify Solutions — Strategic Link Building & Digital Authority',
  description:
    'We help businesses and SEO agencies strengthen their online presence through strategic link building, quality editorial placements, and content-driven growth.',
  keywords: [
    'link building agency',
    'guest post placements',
    'editorial backlinks',
    'SaaS link building',
    'white-label SEO outreach',
    'Swiftify Solutions',
  ],
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon.svg', type: 'image/svg+xml' },
    ],
    shortcut: ['/favicon.ico'],
    apple: [{ url: '/apple-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  openGraph: {
    title: 'Swiftify Solutions — Strategic Link Building & Digital Authority',
    description:
      '100% manual editorial outreach, zero PBNs, and transparent reporting for brands and SEO agencies worldwide.',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600;700&family=Source+Code+Pro:wght@500;600&family=Wix+Madefor+Display:wght@600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-body bg-light-surface text-light-on-surface antialiased min-h-screen flex flex-col">
        {children}
      </body>
    </html>
  );
}
