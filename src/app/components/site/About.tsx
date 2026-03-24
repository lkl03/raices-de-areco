import {brand, sectionIds} from '@/app/lib/site';
import Container from './Container';
import Reveal from './Reveal';

export default function About() {
  return (
    <section id={sectionIds.about} className="mt-24 sm:mt-32">
      <Container>
        <div className="grid gap-10 border-t border-raices-line/80 pt-16 lg:grid-cols-[0.82fr_1.18fr]">
          <Reveal>
            <div className="max-w-md">
              <p className="text-[11px] uppercase tracking-[0.34em] text-raices-muted">
                {brand.about.label}
              </p>
              <h2 className="mt-4 font-display text-[clamp(2.25rem,5vw,4rem)] leading-[0.96] tracking-[-0.055em] text-raices-ink">
                {brand.about.title}
              </h2>

              <p className="mt-8 max-w-sm border-l border-raices-line pl-5 font-display text-[1.55rem] leading-[1.08] text-raices-bark sm:text-[1.9rem]">
                {brand.about.aside}
              </p>
            </div>
          </Reveal>

          <Reveal delay={90}>
            <div className="grid gap-6 lg:grid-cols-[1.08fr_0.92fr]">
              <div className="space-y-5 text-[1.02rem] leading-relaxed text-raices-muted">
                {brand.about.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <div className="rounded-[1.75rem] border border-raices-line/80 bg-raices-paper/90 p-6 shadow-[0_18px_35px_rgba(97,74,57,0.05)] sm:p-7">
                <p className="text-[10px] uppercase tracking-[0.32em] text-raices-muted">
                  la marca se construye desde
                </p>

                <div className="mt-6 space-y-6">
                  <div>
                    <p className="font-display text-[1.45rem] leading-none text-raices-ink">
                      Materia
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-raices-muted">
                      Superficies nobles, texturas visibles y una paleta serena.
                    </p>
                  </div>

                  <div>
                    <p className="font-display text-[1.45rem] leading-none text-raices-ink">
                      Ritmo
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-raices-muted">
                      Mucho aire, jerarquía clara y una lectura que nunca apura.
                    </p>
                  </div>

                  <div>
                    <p className="font-display text-[1.45rem] leading-none text-raices-ink">
                      Detalle
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-raices-muted">
                      Terminaciones suaves, tipografía cuidada y decisiones con intención.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
