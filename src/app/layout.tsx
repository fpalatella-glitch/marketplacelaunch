import type { Metadata, Viewport } from 'next';
import { Analytics } from '@vercel/analytics/next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://evoomade.it'),
  title: 'EvooMade — Vendi il tuo Olio EVO Italiano Online | Programma Produttori Top 50',
  description:
    "Dedicato ai frantoi e produttori d'eccellenza italiani. Vetrina digitale, assistente IA SEO, spedizioni personalizzate, pagamenti diretti Stripe e zero costi fissi.",
  openGraph: {
    type: 'website',
    locale: 'it_IT',
    siteName: 'EvooMade',
    url: 'https://evoomade.it',
    title: 'EvooMade — Vendi il tuo Olio EVO Italiano Online',
    description:
      "Selezione esclusiva dei primi 50 frantoi e produttori italiani d'eccellenza. Zero costi fissi, paghi solo quando vendi.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#ebdabc',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="it" className="light scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;600;700;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-body antialiased bg-[#fcfaf7] text-[#131f16] min-h-screen">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
