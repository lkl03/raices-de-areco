import Image from 'next/image';

type AboutImage = {
  src: string;
  alt: string;
};

function Tile({
  image,
  aspect,
  sizes,
  className = '',
  priority = false,
}: {
  image: AboutImage;
  aspect: string;
  sizes: string;
  className?: string;
  priority?: boolean;
}) {
  return (
    <article className={`group relative overflow-hidden rounded-[28px] border border-brand-line/70 bg-brand-cream shadow-[0_20px_52px_rgba(48,33,27,0.07)] ${className}`}>
      <div className={`relative w-full h-full ${aspect}`}>
        <Image
          src={image.src}
          alt={image.alt}
          fill
          priority={priority}
          quality={96}
          sizes={sizes}
          className="object-cover object-center"
        />
      </div>
    </article>
  );
}

export default function AboutGallery({ images }: { images: readonly AboutImage[] }) {
  const [primary, secondaryA, secondaryB, secondaryC] = images;

  return (
    <div className="grid gap-4 lg:grid-cols-[minmax(0,1.06fr)_minmax(0,0.94fr)] lg:items-stretch">
      {primary ? (
        <Tile
          image={primary}
          aspect="aspect-[4/5] lg:aspect-[4/5.15]"
          sizes="(max-width: 1024px) 100vw, 42vw"
          className="lg:h-full"
          priority
        />
      ) : null}

      <div className="grid gap-4 grid-cols-2 lg:grid-cols-2 lg:grid-rows-[minmax(0,0.94fr)_minmax(0,1.06fr)]">
        {secondaryA ? (
          <Tile
            image={secondaryA}
            aspect="aspect-[4/5] lg:aspect-[4/4.1]"
            sizes="(max-width: 1024px) 50vw, 18vw"
          />
        ) : null}
        {secondaryB ? (
          <Tile
            image={secondaryB}
            aspect="aspect-[4/5] lg:aspect-[4/4.1]"
            sizes="(max-width: 1024px) 50vw, 18vw"
          />
        ) : null}
        {secondaryC ? (
          <Tile
            image={secondaryC}
            aspect="col-span-2 aspect-[16/9] lg:aspect-[16/7.1]"
            sizes="(max-width: 1024px) 100vw, 36vw"
          />
        ) : null}
      </div>
    </div>
  );
}
