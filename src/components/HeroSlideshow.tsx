'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';

import type { HeroImage } from '@/data/site';

export default function HeroSlideshow({ images }: { images: readonly HeroImage[] }) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (images.length <= 1) return;
    const id = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % images.length);
    }, 5800);
    return () => window.clearInterval(id);
  }, [images.length]);

  return (
    <div className="absolute inset-0 overflow-hidden">
      {images.map((image, index) => (
        <div
          key={image.src}
          className={`absolute inset-0 transition-opacity duration-[1800ms] ease-out ${index === activeIndex ? 'opacity-100' : 'opacity-0'}`}
        >
          <div className={`absolute inset-0 ${index === activeIndex ? 'hero-pan-active' : 'hero-pan-idle'}`}>
            <Image src={image.src} alt={image.alt} fill priority={index === 0} sizes="100vw" className="object-cover" />
          </div>
        </div>
      ))}
    </div>
  );
}
