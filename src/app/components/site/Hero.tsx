import Image from 'next/image';
import {brand, contactLinks, sectionIds} from '@/app/lib/site';
import Container from './Container';
import Reveal from './Reveal';
import {Button} from '../ui/button';

export default function Hero() {
  return (
    <section
      id={sectionIds.home}
      className="relative overflow-hidden pt-28 sm:pt-36 lg:pt-40"
    >
      <div className="absolute inset-x-0 top-0 h-72 bg-[radial-gradient(circle_at_top,_rgba(194,168,143,0.22),_transparent_72%)]" />

      <Container className="relative">
        <div className="grid gap-12 lg:grid-cols-[0.94fr_1.06fr] lg:items-end">
          <Reveal className="relative z-10">
            <div className="max-w-[34rem]">
              <p className="text-[11px] uppercase tracking-[0.34em] text-raices-muted">
                {brand.hero.eyebrow}
              </p>

              <h1 className="mt-6 font-display text-[clamp(3.65rem,9vw,7.5rem)] leading-[0.9] tracking-[-0.07em] text-raices-ink">
                Raíces
                <span className="block pl-[0.18em]">de Areco</span>
              </h1>

              <p className="mt-6 max-w-xl text-balance text-[1.28rem] leading-[1.4] text-raices-muted sm:text-[1.45rem]">
                {brand.hero.statement}
              </p>

              <p className="mt-5 max-w-lg text-base leading-relaxed text-raices-muted/95 sm:text-[1.02rem]">
                {brand.hero.body}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Button href={`#${sectionIds.pieces}`} withArrow>
                  {brand.hero.ctaPrimary}
                </Button>

                <Button
                  href={contactLinks.instagram}
                  variant="text"
                  target="_blank"
                  rel="noreferrer"
                >
                  {brand.hero.ctaSecondary}
                </Button>
              </div>

              <div className="mt-10 max-w-md border-l border-raices-line pl-4 text-sm italic leading-relaxed text-raices-muted">
                {brand.hero.note}
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="relative mx-auto w-full max-w-[760px] pb-14 sm:pb-16">
              <div className="relative ml-auto h-[30rem] overflow-hidden rounded-[2rem] border border-raices-line/80 bg-raices-paper shadow-[0_30px_70px_rgba(97,74,57,0.08)] sm:h-[38rem] lg:h-[46rem]">
                <Image
                  src="/raices/hero-main.svg"
                  alt="Composición editorial principal de Raíces de Areco con piezas artesanales y texturas cálidas."
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 52vw"
                  className="object-cover"
                />
              </div>

              <div className="absolute left-0 top-[58%] w-[44%] min-w-[220px] overflow-hidden rounded-[1.75rem] border border-raices-line/80 bg-raices-paper shadow-[0_22px_50px_rgba(97,74,57,0.08)] sm:top-[56%]">
                <Image
                  src="/raices/hero-detail.svg"
                  alt="Detalle de packaging artesanal con texturas, papel y fibras naturales."
                  width={760}
                  height={760}
                  sizes="(max-width: 640px) 45vw, 24vw"
                  className="h-auto w-full"
                />
              </div>

              <div className="absolute left-5 top-5 rounded-full border border-white/45 bg-white/75 px-4 py-2 text-[10px] uppercase tracking-[0.3em] text-raices-ink/70 backdrop-blur-sm">
                hecho en series cortas
              </div>

              <div className="absolute bottom-0 right-4 max-w-[16rem] rounded-[1.4rem] border border-raices-line/80 bg-raices-canvas/92 p-4 shadow-[0_18px_35px_rgba(97,74,57,0.06)]">
                <p className="text-[10px] uppercase tracking-[0.32em] text-raices-muted">
                  ritmo de marca
                </p>
                <p className="mt-3 text-sm leading-relaxed text-raices-muted">
                  Simple, cálido y sin artificio.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
