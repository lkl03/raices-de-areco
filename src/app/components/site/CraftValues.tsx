import {cn} from '@/app/lib/cn';
import {brand, sectionIds, valueItems} from '@/app/lib/site';
import Container from './Container';
import Reveal from './Reveal';

export default function CraftValues() {
  return (
    <section id={sectionIds.values} className="mt-24 sm:mt-32">
      <Container>
        <div className="rounded-[2.2rem] border border-raices-line/80 bg-raices-sand/38 px-6 py-10 sm:px-10 sm:py-14 lg:px-12">
          <div className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr]">
            <Reveal>
              <div className="max-w-md">
                <p className="text-[11px] uppercase tracking-[0.34em] text-raices-muted">
                  {brand.values.label}
                </p>
                <h2 className="mt-4 font-display text-[clamp(2.15rem,4.8vw,3.8rem)] leading-[0.97] tracking-[-0.05em] text-raices-ink">
                  {brand.values.title}
                </h2>
                <p className="mt-5 text-base leading-relaxed text-raices-muted">
                  {brand.values.intro}
                </p>
              </div>
            </Reveal>

            <div>
              {valueItems.map((item, index) => (
                <Reveal key={item.number} delay={index * 80}>
                  <article
                    className={cn(
                      'grid gap-4 border-t border-raices-line/80 py-6 sm:grid-cols-[auto_1fr] sm:gap-8',
                      index === 0 && 'border-t-0 pt-0'
                    )}
                  >
                    <span className="font-display text-[2.7rem] leading-none tracking-[-0.05em] text-raices-bark/85 sm:text-[3.2rem]">
                      {item.number}
                    </span>

                    <div>
                      <h3 className="font-display text-[1.65rem] leading-none tracking-[-0.03em] text-raices-ink">
                        {item.title}
                      </h3>
                      <p className="mt-3 max-w-xl text-sm leading-relaxed text-raices-muted">
                        {item.body}
                      </p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
