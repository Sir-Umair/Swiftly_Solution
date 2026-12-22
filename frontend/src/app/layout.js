import './globals.css';

export const metadata = {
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
