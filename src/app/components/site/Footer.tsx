import {brand, sectionIds} from '@/app/lib/site';
import Container from './Container';

export default function Footer() {
  return (
    <footer className="border-t border-raices-line/80 bg-raices-paper/55 py-8 sm:py-10">
      <Container className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-display text-[1.55rem] leading-none tracking-[-0.04em] text-raices-ink">
            {brand.name}
          </p>
          <p className="mt-2 text-sm text-raices-muted">{brand.location}</p>
        </div>

        <p className="max-w-xl text-sm leading-relaxed text-raices-muted">
          {brand.footer.note}
        </p>

        <a
          href={`#${sectionIds.home}`}
          className="text-sm text-raices-muted transition-colors duration-300 hover:text-raices-ink"
        >
          Volver arriba
        </a>
      </Container>
    </footer>
  );
}
