import {brand, contactLinks, sectionIds} from '@/app/lib/site';
import Container from './Container';
import Reveal from './Reveal';

export default function Contact() {
  return (
    <section id={sectionIds.contact} className="mt-24 pb-20 sm:mt-32 sm:pb-28">
      <Container>
        <div className="grid gap-10 border-t border-raices-line/80 pt-16 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <div className="max-w-lg">
              <p className="text-[11px] uppercase tracking-[0.34em] text-raices-muted">
                {brand.contact.label}
              </p>
              <h2 className="mt-4 font-display text-[clamp(2.25rem,5vw,4rem)] leading-[0.96] tracking-[-0.055em] text-raices-ink">
                {brand.contact.title}
              </h2>
              <p className="mt-5 text-base leading-relaxed text-raices-muted">
                {brand.contact.body}
              </p>
            </div>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2">
            <Reveal delay={100}>
              <a
                href={contactLinks.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="group flex h-full flex-col rounded-[1.75rem] border border-raices-line/80 bg-raices-paper/92 p-6 shadow-[0_18px_35px_rgba(97,74,57,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-raices-soil/30"
              >
                <span className="text-[10px] uppercase tracking-[0.32em] text-raices-muted">
                  WhatsApp
                </span>
                <span className="mt-6 font-display text-[1.9rem] leading-none tracking-[-0.035em] text-raices-ink">
                  {brand.contact.whatsappTitle}
                </span>
                <span className="mt-3 text-sm leading-relaxed text-raices-muted">
                  {brand.contact.whatsappBody}
                </span>
                <span className="mt-auto pt-8 text-sm text-raices-soil transition-transform duration-300 group-hover:translate-x-1">
                  Abrir WhatsApp →
                </span>
              </a>
            </Reveal>

            <Reveal delay={180}>
              <a
                href={contactLinks.instagram}
                target="_blank"
                rel="noreferrer"
                className="group flex h-full flex-col rounded-[1.75rem] border border-raices-line/80 bg-raices-sand/38 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-raices-soil/30"
              >
                <span className="text-[10px] uppercase tracking-[0.32em] text-raices-muted">
                  Instagram
                </span>
                <span className="mt-6 font-display text-[1.9rem] leading-none tracking-[-0.035em] text-raices-ink">
                  {brand.contact.instagramTitle}
                </span>
                <span className="mt-3 text-sm leading-relaxed text-raices-muted">
                  {brand.contact.instagramBody}
                </span>
                <span className="mt-auto pt-8 text-sm text-raices-soil transition-transform duration-300 group-hover:translate-x-1">
                  Abrir Instagram →
                </span>
              </a>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
