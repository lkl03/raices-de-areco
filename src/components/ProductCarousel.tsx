'use client';

import Link from 'next/link';
import Image from 'next/image';
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type MouseEvent as ReactMouseEvent,
  type PointerEvent as ReactPointerEvent,
} from 'react';
import type { Product } from '@/data/products';
import { ArrowLeftIcon, ArrowRightIcon } from './icons';

function ProductCard({
  product,
  onClickCapture,
  priority = false,
}: {
  product: Product;
  onClickCapture: (event: ReactMouseEvent<HTMLAnchorElement>) => void;
  priority?: boolean;
}) {
  return (
    <article className="group h-full overflow-hidden rounded-[30px] border border-brand-line bg-white shadow-[0_22px_55px_rgba(48,33,27,0.06)] transition-transform duration-300 hover:-translate-y-1">
      <Link href={`/productos/${product.slug}`} onClickCapture={onClickCapture} className="block h-full">
        <div className="relative aspect-[4/4.5] overflow-hidden bg-brand-cream">
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 84vw, (max-width: 1200px) 52vw, 420px"
            quality={92}
            priority={priority}
            className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.04]"
          />
        </div>
        <div className="space-y-4 px-5 py-5 sm:px-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-[11px] uppercase tracking-[0.28em] text-brand-earth/60">raíces</p>
              <h3 className="mt-2 font-display text-[1.95rem] leading-none tracking-[-0.05em] text-brand-earth">{product.name}</h3>
            </div>
            <span className="mt-1 inline-flex h-3 w-3 rounded-full bg-brand-forest/75" />
          </div>
          <p className="text-sm leading-relaxed text-brand-muted">{product.shortDescription}</p>
          <div className="flex items-center justify-between gap-3 border-t border-brand-line pt-4 text-sm">
            <span className="rounded-full bg-brand-cream px-3 py-1.5 text-brand-earth">{product.price}</span>
            <span className="inline-flex items-center gap-2 font-medium text-brand-earth">
              Ver producto
              <ArrowRightIcon />
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}

export default function ProductCarousel({ products }: { products: Product[] }) {
  const visibleProducts = useMemo(() => [...products, ...products, ...products], [products]);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const cardStepRef = useRef(0);
  const setWidthRef = useRef(0);
  const autoplayRef = useRef<number | null>(null);
  const isProgrammaticScrollRef = useRef(false);
  const dragState = useRef({ active: false, startX: 0, startScrollLeft: 0, moved: false });
  const suppressClickRef = useRef(false);
  const [isDragging, setIsDragging] = useState(false);

  const measure = useCallback(() => {
    const track = trackRef.current;
    if (!track || products.length === 0) return;

    const firstCard = track.querySelector<HTMLElement>('[data-product-card]');
    if (!firstCard) return;

    const styles = window.getComputedStyle(track);
    const gap = Number.parseFloat(styles.columnGap || styles.gap || '24') || 24;
    const cardStep = firstCard.offsetWidth + gap;
    cardStepRef.current = cardStep;
    setWidthRef.current = cardStep * products.length;

    if (track.scrollLeft === 0) {
      track.scrollLeft = setWidthRef.current;
    }
  }, [products.length]);

  useLayoutEffect(() => {
    measure();
    const onResize = () => measure();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [measure]);

  const normalizeScrollPosition = useCallback(() => {
    const track = trackRef.current;
    const setWidth = setWidthRef.current;
    if (!track || !setWidth) return;

    if (track.scrollLeft < setWidth * 0.5) {
      track.scrollLeft += setWidth;
    } else if (track.scrollLeft > setWidth * 1.5) {
      track.scrollLeft -= setWidth;
    }
  }, []);

  const moveByStep = useCallback((direction: 'prev' | 'next') => {
    const track = trackRef.current;
    const cardStep = cardStepRef.current;
    if (!track || !cardStep) return;

    isProgrammaticScrollRef.current = true;
    const delta = direction === 'next' ? cardStep : -cardStep;
    track.scrollTo({ left: track.scrollLeft + delta, behavior: 'smooth' });

    window.setTimeout(() => {
      normalizeScrollPosition();
      isProgrammaticScrollRef.current = false;
    }, 420);
  }, [normalizeScrollPosition]);

  useEffect(() => {
    if (products.length <= 1) return;

    autoplayRef.current = window.setInterval(() => {
      if (!dragState.current.active) {
        moveByStep('next');
      }
    }, 6000);

    return () => {
      if (autoplayRef.current) {
        window.clearInterval(autoplayRef.current);
      }
    };
  }, [moveByStep, products.length]);

  const pauseAutoplay = () => {
    if (autoplayRef.current) {
      window.clearInterval(autoplayRef.current);
      autoplayRef.current = null;
    }
  };

  const restartAutoplay = useCallback(() => {
    if (products.length <= 1) return;
    pauseAutoplay();
    autoplayRef.current = window.setInterval(() => {
      if (!dragState.current.active) {
        moveByStep('next');
      }
    }, 6000);
  }, [moveByStep, products.length]);

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    const track = trackRef.current;
    if (!track) return;
    dragState.current = {
      active: true,
      startX: event.clientX,
      startScrollLeft: track.scrollLeft,
      moved: false,
    };
    setIsDragging(true);
    suppressClickRef.current = false;
    pauseAutoplay();
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const track = trackRef.current;
    if (!track || !dragState.current.active) return;
    const deltaX = event.clientX - dragState.current.startX;
    if (Math.abs(deltaX) > 6) {
      dragState.current.moved = true;
      suppressClickRef.current = true;
    }
    track.scrollLeft = dragState.current.startScrollLeft - deltaX;
    normalizeScrollPosition();
  };

  const endDrag = (event?: ReactPointerEvent<HTMLDivElement>) => {
    const track = trackRef.current;
    if (!dragState.current.active) return;

    dragState.current.active = false;
    setIsDragging(false);


    normalizeScrollPosition();
    restartAutoplay();

    if (dragState.current.moved) {
      window.setTimeout(() => {
        suppressClickRef.current = false;
      }, 120);
    } else {
      suppressClickRef.current = false;
    }
  };

  const handleCardClickCapture = (event: ReactMouseEvent<HTMLAnchorElement>) => {
    if (suppressClickRef.current || dragState.current.moved) {
      event.preventDefault();
      event.stopPropagation();
    }
  };

  return (
    <div className="mt-10">
      <div className="mb-5 flex items-center justify-end gap-2">
        <button
          type="button"
          onClick={() => {
            moveByStep('prev');
            restartAutoplay();
          }}
          className="inline-flex h-12 w-12 cursor-pointer items-center justify-center rounded-full bg-brand-earth text-white shadow-[0_16px_30px_rgba(68,46,40,0.18)] transition-transform duration-300 hover:-translate-y-0.5"
          aria-label="Ver productos anteriores"
        >
          <ArrowLeftIcon className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => {
            moveByStep('next');
            restartAutoplay();
          }}
          className="inline-flex h-12 w-12 cursor-pointer items-center justify-center rounded-full bg-brand-earth text-white shadow-[0_16px_30px_rgba(68,46,40,0.18)] transition-transform duration-300 hover:-translate-y-0.5"
          aria-label="Ver siguientes productos"
        >
          <ArrowRightIcon className="h-4 w-4" />
        </button>
      </div>

      <div
        ref={trackRef}
        className={`hide-scrollbar -mx-4 flex gap-6 overflow-x-auto px-4 pb-3 [scrollbar-width:none] sm:-mx-6 sm:px-6 lg:mx-0 lg:px-0 ${
          isDragging ? 'cursor-grabbing select-none' : 'cursor-grab'
        }`}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onPointerLeave={endDrag}
        onScroll={() => {
          if (!isProgrammaticScrollRef.current) {
            normalizeScrollPosition();
          }
        }}
      >
        {visibleProducts.map((product, index) => (
          <div
            key={`${product.slug}-${index}`}
            data-product-card
            className="min-w-0 shrink-0 basis-[84vw] sm:basis-[62vw] md:basis-[380px] xl:basis-[400px]"
          >
            <ProductCard product={product} onClickCapture={handleCardClickCapture} priority={index < products.length + 1} />
          </div>
        ))}
      </div>
    </div>
  );
}
