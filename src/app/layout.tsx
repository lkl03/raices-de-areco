import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: 'Raíces de Areco',
    template: '%s | Raíces de Areco',
  },
  description: 'Proyecto familiar dedicado a la plantación de nueces pecan, granola, garrapiñada y nueces bañadas en chocolate desde San Antonio de Areco.',
  keywords: [
    'Raíces de Areco',
    'nueces pecan',
    'granola artesanal',
    'garrapiñada de nuez pecan',
    'nueces bañadas en chocolate',
    'San Antonio de Areco',
    'productor de pecan',
  ],
  applicationName: 'Raíces de Areco',
  openGraph: {
    title: 'Raíces de Areco',
    description: 'Proyecto familiar dedicado a la plantación de nueces pecan, granola, garrapiñada y nueces bañadas en chocolate.',
    siteName: 'Raíces de Areco',
    locale: 'es_AR',
    type: 'website',
    images: [
      {
        url: '/raices/thumbnail-2.webp',
        width: 1200,
        height: 630,
        alt: 'Raíces de Areco en el campo.',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Raíces de Areco',
    description: 'Proyecto familiar dedicado a la plantación de nueces pecan en San Antonio de Areco.',
    images: ['/raices/thumbnail-2.webp'],
  },
  icons: {
    icon: [{ url: '/raices/logo.png', type: 'image/png' }],
    apple: [{ url: '/raices/logo.png', type: 'image/png' }],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className="scroll-smooth">
      <body>{children}</body>
    </html>
  );
}
