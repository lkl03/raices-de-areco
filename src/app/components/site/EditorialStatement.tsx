import Image from 'next/image';
import {brand, sectionIds} from '@/app/lib/site';
import Container from './Container';
import Reveal from './Reveal';

export default function EditorialStatement() {
  return (
    <section id={sectionIds.editorial} className="mt-24 sm:mt-32">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[1.06fr_0.94fr] lg:items-center">
          <Reveal>
            <div className="overflow-hidden rounded-[2rem] border border-raices-line/80 bg-raices-paper shadow-[0_20px_45px_rgba(97,74,57,0.05)]">
              <Image
                src="/raices/editorial.svg"
                alt="Escena editorial amplia con piezas artesanales, fibras naturales y composición cálida."
                width={1600}
                height={900}
                sizes="(max-width: 1024px) 100vw, 56vw"
                className="h-auto w-full"
              />
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="max-w-xl">
              <p className="text-[11px] uppercase tracking-[0.34em] text-raices-muted">
                {brand.editorial.label}
              </p>
              <blockquote className="mt-4 font-display text-[clamp(2.15rem,4.6vw,4rem)] leading-[0.95] tracking-[-0.055em] text-raices-ink">
                {brand.editorial.quote}
              </blockquote>
              <p className="mt-6 text-base leading-relaxed text-raices-muted">
                {brand.editorial.body}
              </p>
              <p className="mt-8 text-[11px] uppercase tracking-[0.32em] text-raices-muted">
                editorial, cálida, con aire y jerarquía visual
              </p>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
