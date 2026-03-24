import Image from 'next/image';
import {brand, pieceItems, sectionIds} from '@/app/lib/site';
import Container from './Container';
import Reveal from './Reveal';

export default function PiecesShowcase() {
  const [firstPiece, secondPiece, thirdPiece] = pieceItems;

  return (
    <section id={sectionIds.pieces} className="mt-24 sm:mt-32">
      <Container>
        <div className="max-w-[44rem]">
          <p className="text-[11px] uppercase tracking-[0.34em] text-raices-muted">
            {brand.pieces.label}
          </p>
          <h2 className="mt-4 font-display text-[clamp(2.25rem,5vw,4rem)] leading-[0.96] tracking-[-0.055em] text-raices-ink">
            {brand.pieces.title}
          </h2>
          <p className="mt-5 text-base leading-relaxed text-raices-muted">
            {brand.pieces.intro}
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-12 lg:items-start">
          <Reveal className="lg:col-span-5">
            <article className="space-y-5">
              <div className="overflow-hidden rounded-[2rem] border border-raices-line/80 bg-raices-paper shadow-[0_20px_45px_rgba(97,74,57,0.05)]">
                <Image
                  src={firstPiece.image}
                  alt={firstPiece.alt}
                  width={960}
                  height={1240}
                  sizes="(max-width: 1024px) 100vw, 38vw"
                  className="h-auto w-full"
                />
              </div>

              <div className="max-w-sm pl-1">
                <p className="font-display text-[1.5rem] leading-none text-raices-ink">
                  {firstPiece.title}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-raices-muted">
                  {firstPiece.caption}
                </p>
              </div>
            </article>
          </Reveal>

          <div className="space-y-6 lg:col-span-7">
            <Reveal delay={100}>
              <article className="grid gap-5 lg:grid-cols-[1.12fr_0.88fr] lg:items-end">
                <div className="overflow-hidden rounded-[2rem] border border-raices-line/80 bg-raices-paper shadow-[0_20px_45px_rgba(97,74,57,0.05)]">
                  <Image
                    src={secondPiece.image}
                    alt={secondPiece.alt}
                    width={1400}
                    height={900}
                    sizes="(max-width: 1024px) 100vw, 46vw"
                    className="h-auto w-full"
                  />
                </div>

                <div className="lg:pb-4">
                  <p className="font-display text-[1.7rem] leading-[1.02] tracking-[-0.03em] text-raices-ink">
                    {secondPiece.title}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-raices-muted">
                    {secondPiece.caption}
                  </p>
                </div>
              </article>
            </Reveal>

            <Reveal delay={180}>
              <article className="grid gap-5 sm:grid-cols-[0.92fr_1.08fr]">
                <div className="rounded-[1.75rem] border border-raices-line/80 bg-raices-sand/42 p-6 sm:p-8">
                  <p className="text-[10px] uppercase tracking-[0.32em] text-raices-muted">
                    cómo se presenta
                  </p>
                  <p className="mt-5 font-display text-[1.8rem] leading-[1.03] tracking-[-0.035em] text-raices-ink">
                    Sin catálogo rígido. Sin grilla de producto.
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-raices-muted">
                    La sección prioriza contexto, materialidad y atmósfera antes que precio o ficha técnica. La marca aparece como experiencia, no como inventario.
                  </p>
                </div>

                <div className="space-y-5">
                  <div className="overflow-hidden rounded-[1.75rem] border border-raices-line/80 bg-raices-paper shadow-[0_20px_45px_rgba(97,74,57,0.05)]">
                    <Image
                      src={thirdPiece.image}
                      alt={thirdPiece.alt}
                      width={960}
                      height={1180}
                      sizes="(max-width: 640px) 100vw, 30vw"
                      className="h-auto w-full"
                    />
                  </div>

                  <div>
                    <p className="font-display text-[1.45rem] leading-none text-raices-ink">
                      {thirdPiece.title}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-raices-muted">
                      {thirdPiece.caption}
                    </p>
                  </div>
                </div>
              </article>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
