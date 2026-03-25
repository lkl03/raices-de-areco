import Image from 'next/image';
import Container from './Container';
import { brand } from '@/data/site';
import { WhatsAppIcon } from './icons';

const navItems = [
  { href: '#quienes-somos', label: 'Quiénes somos' },
  { href: '#productos', label: 'Productos' },
  { href: '#contacto', label: 'Contacto' },
];

export default function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-5">
      <Container>
        <div className="rounded-full border border-[rgba(109,81,73,0.12)] bg-[rgba(250,247,242,0.88)] shadow-[0_18px_60px_rgba(56,37,29,0.08)] backdrop-blur-xl">
          <div className="flex items-center justify-between gap-3 px-4 py-3 sm:px-5">
            <a href="#inicio" className="flex min-w-0 items-center gap-3">
              <Image src="/raices/logo.png" alt="Raíces de Areco" width={46} height={46} className="h-11 w-11 rounded-full object-cover" />
              <div className="min-w-0">
                <p className="font-display text-[1.4rem] leading-none tracking-[-0.05em] text-brand-earth sm:text-[1.65rem]">raíces de areco</p>
              </div>
            </a>

            <nav className="hidden items-center gap-8 text-sm text-brand-earth/72 lg:flex">
              {navItems.map((item) => (
                <a key={item.href} href={item.href} className="transition-colors duration-300 hover:text-brand-earth">
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="hidden items-center gap-3 sm:flex">
              <a
                href={brand.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-brand-earth px-4 py-2.5 text-sm text-white transition-transform duration-300 hover:-translate-y-0.5"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Escribinos
              </a>
            </div>

            <details className="group relative lg:hidden">
              <summary className="flex h-11 w-11 cursor-pointer list-none items-center justify-center rounded-full border border-brand-earth/12 bg-white text-brand-earth transition-colors hover:bg-brand-cream">
                <span className="sr-only">Abrir menú</span>
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7">
                  <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
                </svg>
              </summary>
              <div className="absolute right-0 mt-3 min-w-[220px] overflow-hidden rounded-[24px] border border-brand-earth/12 bg-[rgba(250,247,242,0.96)] p-2 shadow-[0_24px_60px_rgba(56,37,29,0.12)] backdrop-blur-xl">
                {navItems.map((item) => (
                  <a key={item.href} href={item.href} className="block rounded-2xl px-4 py-3 text-sm text-brand-earth/78 transition-colors hover:bg-white hover:text-brand-earth">
                    {item.label}
                  </a>
                ))}
                <a href={brand.whatsapp} target="_blank" rel="noreferrer" className="mt-1 flex items-center gap-2 rounded-2xl bg-brand-earth px-4 py-3 text-sm text-white">
                  <WhatsAppIcon className="h-4 w-4" />
                  Escribinos
                </a>
              </div>
            </details>
          </div>
        </div>
      </Container>
    </header>
  );
}
