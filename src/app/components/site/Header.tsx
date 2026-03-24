'use client';

import {useEffect, useState} from 'react';
import {cn} from '@/app/lib/cn';
import {brand, contactLinks, navItems, sectionIds} from '@/app/lib/site';
import Container from './Container';
import {Button} from '../ui/button';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener('scroll', handleScroll, {passive: true});
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-500',
        scrolled
          ? 'border-b border-raices-line/80 bg-raices-canvas/88 backdrop-blur-md'
          : 'bg-transparent'
      )}
    >
      <Container className="flex items-center justify-between gap-4 py-4 sm:py-5">
        <div className="flex min-w-0 items-baseline gap-3">
          <a
            href={`#${sectionIds.home}`}
            className="truncate font-display text-[1.45rem] leading-none tracking-[-0.05em] text-raices-ink sm:text-[1.7rem]"
          >
            {brand.name}
          </a>
          <span className="hidden text-[10px] uppercase tracking-[0.34em] text-raices-muted/80 md:block">
            {brand.location}
          </span>
        </div>

        <nav className="hidden items-center gap-6 md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-display text-[0.96rem] tracking-[-0.02em] text-raices-muted transition-colors duration-300 hover:text-raices-ink"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 sm:gap-4">
          <a
            href={contactLinks.instagram}
            target="_blank"
            rel="noreferrer"
            className="hidden text-sm text-raices-muted transition-colors duration-300 hover:text-raices-ink md:inline-flex"
          >
            Instagram
          </a>

          <Button
            href={`#${sectionIds.contact}`}
            variant="secondary"
            className="px-4 py-2.5 text-xs sm:px-5 sm:py-3 sm:text-sm"
          >
            Contacto
          </Button>
        </div>
      </Container>
    </header>
  );
}
