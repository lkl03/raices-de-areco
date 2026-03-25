import { notFound } from 'next/navigation';
import Container from '@/components/Container';
import Footer from '@/components/Footer';
import Navbar from '@/components/Navbar';
import ProductMediaGallery from '@/components/ProductMediaGallery';
import { ArrowLeftIcon, WhatsAppIcon } from '@/components/icons';
import { productsBySlug } from '@/data/products';
import { brand } from '@/data/site';

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = productsBySlug[slug as keyof typeof productsBySlug];
  if (!product) notFound();

  const whatsappHref = `${brand.whatsappPurchaseBase}?text=${encodeURIComponent(product.whatsappText)}`;

  return (
    <div className="flex min-h-screen flex-col bg-brand-ivory">
      <Navbar />
      <main className="flex-1 pt-28 sm:pt-32">
        <Container className="pb-16 sm:pb-20">
          <a href="/#productos" className="inline-flex items-center gap-2 text-sm text-brand-earth/72 transition-colors hover:text-brand-earth">
            <ArrowLeftIcon />
            volver
          </a>
          <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:items-start">
            <ProductMediaGallery images={product.gallery} altBase={product.name} />
            <div className="max-w-xl lg:pt-6">
              <p className="section-kicker">raíces</p>
              <h1 className="mt-4 font-display text-[clamp(3rem,6vw,5.2rem)] leading-[0.92] tracking-[-0.06em] text-brand-earth">{product.name}</h1>
              <p className="mt-6 text-base leading-relaxed text-brand-muted sm:text-[1.04rem]">{product.description}</p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <span className="rounded-full bg-brand-cream px-4 py-2 text-sm text-brand-earth">{product.price}</span>
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={whatsappHref} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-brand-earth px-5 py-3 text-sm font-medium text-white transition-transform duration-300 hover:-translate-y-0.5">
                  <WhatsAppIcon className="h-4 w-4" />
                  Consultar por WhatsApp
                </a>
              </div>
            </div>
          </div>
        </Container>
      </main>
      <Footer />
    </div>
  );
}
