import Image from 'next/image';
import Container from '@/components/Container';
import AboutGallery from '@/components/AboutGallery';
import Footer from '@/components/Footer';
import HeroSlideshow from '@/components/HeroSlideshow';
import LeafSprig from '@/components/LeafSprig';
import Navbar from '@/components/Navbar';
import ProductCarousel from '@/components/ProductCarousel';
import Reveal from '@/components/Reveal';
import { ArrowRightIcon, InstagramIcon, TikTokIcon, WhatsAppIcon } from '@/components/icons';
import { products } from '@/data/products';
import { aboutImages, brand, heroImages, socialFeed } from '@/data/site';

const feedAspectClasses = {
  square: 'aspect-square',
  portrait: 'aspect-[4/5]',
  landscape: 'aspect-[5/4]',
};

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main className="overflow-x-hidden bg-brand-ivory text-brand-ink">
        <section id="inicio" className="relative isolate min-h-[100svh] overflow-hidden bg-brand-forest pt-28 sm:pt-32">
          <HeroSlideshow images={heroImages} />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(24,17,14,0.26)_0%,rgba(24,17,14,0.42)_40%,rgba(24,17,14,0.72)_100%)]" />

          <Container className="relative z-10 flex min-h-[calc(100svh-7rem)] items-end pb-12 sm:pb-16">
            <div className="grid w-full gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(300px,0.42fr)] lg:items-end">
              <Reveal className="max-w-3xl text-white">
                <p className="text-[11px] uppercase tracking-[0.34em] text-white/72">cosecha · campo · cocina</p>
                <h1 className="mt-4 font-display text-[clamp(3.6rem,8vw,7.2rem)] leading-[0.88] tracking-[-0.07em]">raíces de areco</h1>
                <p className="mt-5 max-w-xl text-base leading-relaxed text-white/84 sm:text-lg">
                  Proyecto familiar dedicado a la plantación de nueces pecan.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <a href="#productos" className="inline-flex items-center gap-2 rounded-full bg-brand-earth px-5 py-3 text-sm font-medium text-white transition-transform duration-300 hover:-translate-y-0.5">
                    Ver productos
                    <ArrowRightIcon />
                  </a>
                  <a href={brand.whatsapp} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/18 bg-white/10 px-5 py-3 text-sm font-medium text-white transition-transform duration-300 hover:-translate-y-0.5">
                    <WhatsAppIcon className="h-4 w-4" />
                    Escribinos
                  </a>
                </div>
              </Reveal>
            </div>
          </Container>
        </section>

        <section id="quienes-somos" className="relative bg-white py-20 sm:py-24">
          <LeafSprig className="pointer-events-none absolute -left-12 top-10 h-48 w-48 text-brand-forest/12" />
          <LeafSprig className="pointer-events-none absolute right-4 bottom-8 h-44 w-44 text-brand-earth/10" />
          <Container>
            <div className="grid gap-12 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:items-center">
              <Reveal className="max-w-xl">
                <p className="section-kicker">Quiénes somos</p>
                <h2 className="section-title mt-4">Un proyecto familiar ligado al campo y a la cosecha de nueces pecan.</h2>
                <p className="mt-6 text-base leading-relaxed text-brand-muted sm:text-[1.02rem]">
                  Raíces de Areco reúne producto, paisaje, huerta y momentos de cocina desde San Antonio de Areco, con una identidad cálida, cercana y muy propia.
                </p>
                <p className="mt-4 text-base leading-relaxed text-brand-muted sm:text-[1.02rem]">
                  La marca se reconoce en sus colores, en sus bolsas, en el campo y en una forma simple de mostrar lo que hace todos los días.
                </p>
              </Reveal>

              <Reveal delay={120}>
                <AboutGallery images={aboutImages} />
              </Reveal>
            </div>
          </Container>
        </section>

        <section id="productos" className="relative bg-brand-ivory py-20 sm:py-24">
          <LeafSprig className="pointer-events-none absolute right-0 top-0 h-56 w-56 translate-x-1/3 text-brand-earth/12" />
          <LeafSprig className="pointer-events-none absolute left-0 bottom-8 -translate-x-1/3 h-48 w-48 text-brand-forest/10" />
          <Container>
            <Reveal className="max-w-2xl">
              <p className="section-kicker">Nuestros Productos</p>
              <h2 className="section-title mt-4">Una selección de productos para disfrutar el pecan en distintas formas.</h2>
              <p className="mt-5 text-base leading-relaxed text-brand-muted sm:text-[1.02rem]">
                Nueces pecan, granola, garrapiñada y nueces bañadas en chocolate, con una presentación simple y cuidada.
              </p>
            </Reveal>
            <ProductCarousel products={products} />
          </Container>
        </section>

        <section id="instagram" className="relative bg-white py-20 sm:py-24">
          <LeafSprig className="pointer-events-none absolute left-6 top-10 h-44 w-44 text-brand-earth/10" />
          <LeafSprig className="pointer-events-none absolute right-8 bottom-8 h-52 w-52 text-brand-forest/10" />
          <Container>
            <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
              <Reveal className="max-w-2xl">
                <p className="section-kicker">Nuestras Redes</p>
                <h2 className="section-title mt-4">Campo, producto, huerta y cocina en una misma mirada.</h2>
                <p className="mt-5 text-base leading-relaxed text-brand-muted sm:text-[1.02rem]">
                  Un recorrido visual por el universo de Raíces de Areco, con publicaciones para seguir de cerca nuestro proyecto desde las redes.
                </p>
              </Reveal>
              <Reveal delay={120} className="flex flex-wrap gap-3">
                <a href={brand.instagram} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-brand-earth/12 bg-brand-cream px-5 py-3 text-sm text-brand-earth transition-transform duration-300 hover:-translate-y-0.5">
                  <InstagramIcon />
                  {brand.instagramHandle}
                </a>
                <a href={brand.tiktok} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-brand-earth/12 bg-white px-5 py-3 text-sm text-brand-earth transition-transform duration-300 hover:-translate-y-0.5">
                  <TikTokIcon />
                  {brand.tiktokHandle}
                </a>
              </Reveal>
            </div>
            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {socialFeed.map((item, index) => (
                <Reveal key={`${item.src}-${index}`} delay={index * 60}>
                  <a href={item.url} target="_blank" rel="noreferrer" className={`group relative block overflow-hidden rounded-[28px] border border-brand-line bg-brand-cream shadow-[0_18px_45px_rgba(48,33,27,0.05)] ${feedAspectClasses[item.aspect]}`}>
                    <Image src={item.src} alt={item.alt} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
                    <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(18,15,13,0)_40%,rgba(18,15,13,0.28)_100%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                    <div className="absolute right-4 top-4 rounded-full bg-white/88 p-2 text-brand-earth shadow-sm">
                      {item.platform === 'instagram' ? <InstagramIcon className="h-4 w-4" /> : <TikTokIcon className="h-4 w-4" />}
                    </div>
                  </a>
                </Reveal>
              ))}
            </div>
          </Container>
        </section>

        <section id="contacto" className="relative bg-brand-ivory py-20 sm:py-24">
          <LeafSprig className="pointer-events-none absolute -left-14 bottom-6 h-56 w-56 text-brand-forest/12" />
          <LeafSprig className="pointer-events-none absolute right-0 top-10 h-48 w-48 translate-x-1/4 text-brand-earth/10" />
          <Container>
            <div className="grid gap-10 lg:grid-cols-[minmax(0,0.78fr)_minmax(0,1.22fr)] lg:items-start">
              <Reveal className="max-w-xl">
                <p className="section-kicker">Contactanos</p>
                <h2 className="section-title mt-4">Encontranos en redes y por WhatsApp.</h2>
                <p className="mt-5 text-base leading-relaxed text-brand-muted sm:text-[1.02rem]">
                  Un punto directo para consultas, compras y para seguir de cerca el día a día del proyecto.
                </p>
                <div className="mt-8 grid gap-4">
                  <a href={brand.instagram} target="_blank" rel="noreferrer" className="rounded-[24px] border border-brand-line bg-white px-5 py-5 shadow-[0_18px_45px_rgba(48,33,27,0.05)] transition-transform duration-300 hover:-translate-y-0.5">
                    <p className="text-[11px] uppercase tracking-[0.28em] text-brand-earth/60">Instagram</p>
                    <span className="mt-3 inline-block font-display text-[1.7rem] leading-none tracking-[-0.05em] text-brand-earth">{brand.instagramHandle}</span>
                  </a>
                  <a href={brand.tiktok} target="_blank" rel="noreferrer" className="rounded-[24px] border border-brand-line bg-white px-5 py-5 shadow-[0_18px_45px_rgba(48,33,27,0.05)] transition-transform duration-300 hover:-translate-y-0.5">
                    <p className="text-[11px] uppercase tracking-[0.28em] text-brand-earth/60">TikTok</p>
                    <span className="mt-3 inline-block font-display text-[1.7rem] leading-none tracking-[-0.05em] text-brand-earth">{brand.tiktokHandle}</span>
                  </a>
                  <a href={brand.whatsapp} target="_blank" rel="noreferrer" className="rounded-[24px] border border-brand-line bg-white px-5 py-5 shadow-[0_18px_45px_rgba(48,33,27,0.05)] transition-transform duration-300 hover:-translate-y-0.5">
                    <p className="text-[11px] uppercase tracking-[0.28em] text-brand-earth/60">WhatsApp</p>
                    <span className="mt-3 inline-flex items-center gap-3 font-display text-[1.7rem] leading-none tracking-[-0.05em] text-brand-earth">
                      <WhatsAppIcon className="h-5 w-5" />
                      {brand.whatsappNumberLabel}
                    </span>
                  </a>
                </div>
              </Reveal>
              <Reveal delay={120}>
                <div className="overflow-hidden rounded-[32px] border border-brand-line bg-white shadow-[0_26px_60px_rgba(48,33,27,0.07)]">
                  <div className="relative aspect-[4/3.4] w-full overflow-hidden">
                    <iframe title="Mapa aproximado de San Antonio de Areco" src={`https://www.google.com/maps?q=${encodeURIComponent(brand.mapQuery)}&z=12&output=embed`} className="absolute inset-0 h-full w-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
                  </div>
                  <div className="border-t border-brand-line px-5 py-5 sm:px-6">
                    <p className="text-[11px] uppercase tracking-[0.28em] text-brand-earth/60">¿DÓNDE ESTAMOS?</p>
                    <p className="mt-2 font-display text-[1.5rem] leading-none tracking-[-0.05em] text-brand-earth">{brand.location}</p>
                    <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(brand.mapQuery)}`} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-2 rounded-full bg-brand-earth px-4 py-2.5 text-sm text-white transition-transform duration-300 hover:-translate-y-0.5">
                      Encontranos
                      <ArrowRightIcon />
                    </a>
                  </div>
                </div>
              </Reveal>
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
