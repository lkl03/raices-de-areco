import type {Metadata} from 'next';
import {hasLocale} from 'next-intl';
import {notFound} from 'next/navigation';
import '@/app/globals.css';
import {routing} from '@/i18n/routing';
import Footer from '../components/site/Footer';
import Header from '../components/site/Header';

export const metadata: Metadata = {
  title: 'Raíces de Areco | Presencia artesanal contemporánea',
  description:
    'Landing editorial diseñada para traducir una identidad artesanal, cálida y local a una presencia digital sobria, sensible y memorable.'
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({locale}));
}

export default async function LocaleLayout({
  children,
  params
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{locale: string}>;
}>) {
  const {locale} = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  return (
    <html lang={locale} className="scroll-smooth">
      <body className="font-body antialiased">
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-raices-soil focus:px-4 focus:py-2 focus:text-sm focus:text-raices-paper"
        >
          Saltar al contenido
        </a>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
