'use client';

import { useState } from 'react';
import Image from 'next/image';

type ProductMediaGalleryProps = {
  images: string[];
  altBase: string;
};

export default function ProductMediaGallery({ images, altBase }: ProductMediaGalleryProps) {
  const [selected, setSelected] = useState<string | null>(null);
  const [primary, ...secondary] = images;

  return (
    <>
      <div className="grid gap-5 lg:grid-cols-[minmax(0,1.15fr)_minmax(220px,0.85fr)]">
        <button
          type="button"
          onClick={() => setSelected(primary)}
          className="group relative overflow-hidden rounded-[34px] border border-brand-line bg-white shadow-[0_22px_60px_rgba(48,33,27,0.08)]"
        >
          <div className="relative aspect-[4/4.8] w-full h-full">
            <Image src={primary} alt={`${altBase} principal`} fill sizes="(max-width: 1024px) 100vw, 42vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.02]" />
          </div>
        </button>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
          {secondary.map((image, index) => (
            <button
              key={image}
              type="button"
              onClick={() => setSelected(image)}
              className="group relative overflow-hidden rounded-[30px] border border-brand-line bg-white shadow-[0_20px_48px_rgba(48,33,27,0.08)]"
            >
              <div className="relative aspect-[4/3] w-full lg:aspect-[4/3.35]">
                <Image src={image} alt={`${altBase} detalle ${index + 2}`} fill sizes="(max-width: 1024px) 50vw, 24vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
              </div>
            </button>
          ))}
        </div>
      </div>

      {selected ? (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-[rgba(18,13,11,0.78)] p-5" onClick={() => setSelected(null)}>
          <button
            type="button"
            aria-label="Cerrar imagen ampliada"
            onClick={() => setSelected(null)}
            className="absolute right-5 top-5 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-brand-earth shadow-lg"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
            </svg>
          </button>
          <div className="relative h-[82vh] w-full max-w-5xl" onClick={(event) => event.stopPropagation()}>
            <Image src={selected} alt={altBase} fill sizes="100vw" className="object-contain" />
          </div>
        </div>
      ) : null}
    </>
  );
}
