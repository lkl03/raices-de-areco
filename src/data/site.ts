export type HeroImage = { src: string; alt: string };

export const brand = {
  name: 'Raíces de Areco',
  instagramHandle: '@raices_____deareco',
  instagram: 'https://www.instagram.com/raices_____deareco/',
  tiktokHandle: '@raicesdeareco',
  tiktok: 'https://www.tiktok.com/@raicesdeareco',
  whatsapp: 'https://wa.link/XXXXXXXX',
  whatsappPurchaseBase: 'https://wa.me/5491100000000',
  whatsappNumberLabel: '+54 9 11 0000-0000',
  location: 'San Antonio de Areco, Provincia de Buenos Aires.',
  mapQuery: 'San Antonio de Areco, Provincia de Buenos Aires, Argentina',
};

export const heroImages: readonly HeroImage[] = [
  { src: '/raices/thumbnail-2.webp', alt: 'Camino entre pecanes en Raíces de Areco.' },
  { src: '/raices/thumbnail-3.webp', alt: 'Mesa y paisaje de campo en Raíces de Areco.' },
  { src: '/raices/hero-3.webp', alt: 'Vista aérea de un árbol en el campo.' },
] as const;

export const aboutImages = [
  { src: '/raices/us-1.webp', alt: 'Cosecha de nueces pecan en Raíces de Areco.' },
  { src: '/raices/us-2.webp', alt: 'Momento en el campo junto a los perros.' },
  { src: '/raices/us-3.webp', alt: 'Escena de cocina con productos de la marca.' },
  { src: '/raices/us-4.webp', alt: 'Cocinando en San Antonio de Areco.' },
] as const;

type SocialFeedItem = {
  src: string;
  alt: string;
  aspect: 'square' | 'portrait' | 'landscape';
  url: string;
  platform: 'instagram' | 'tiktok';
};

export const socialFeed: readonly SocialFeedItem[] = [
  {
    src: '/raices/thumbnail-1.webp',
    alt: 'Camino entre pecanes en el campo.',
    aspect: 'portrait',
    url: 'https://www.instagram.com/raices_____deareco/reel/C_ZUjpkt9Z7/',
    platform: 'instagram',
  },
  {
    src: '/raices/thumbnail-2.webp',
    alt: 'Nueces bañadas en chocolate.',
    aspect: 'square',
    url: 'https://www.instagram.com/raices_____deareco/reel/C944C3xMJd1/',
    platform: 'instagram',
  },
  {
    src: '/raices/thumbnail-3.webp',
    alt: 'Granola de la marca.',
    aspect: 'square',
    url: 'https://www.instagram.com/raices_____deareco/reel/C9I2X5Tvedn/',
    platform: 'instagram',
  },
  {
    src: '/raices/thumbnail-4.webp',
    alt: 'Nueces pecan en bolsa transparente.',
    aspect: 'portrait',
    url: 'https://www.instagram.com/raices_____deareco/reel/DV7JSw8DdPo/',
    platform: 'instagram',
  },
  {
    src: '/raices/thumbnail-5.webp',
    alt: 'Granola servida en bowl.',
    aspect: 'landscape',
    url: 'https://www.tiktok.com/@raicesdeareco/video/7618003541499628807',
    platform: 'tiktok',
  },
  {
    src: '/raices/thumbnail-6.webp',
    alt: 'Entrada al espacio de campo.',
    aspect: 'portrait',
    url: 'https://www.tiktok.com/@raicesdeareco/video/7610853436342439186',
    platform: 'tiktok',
  },
  {
    src: '/raices/thumbnail-7.webp',
    alt: 'Escena de fuego y gastronomía.',
    aspect: 'square',
    url: 'https://www.tiktok.com/@raicesdeareco/video/7610137090747141383',
    platform: 'tiktok',
  },
  {
    src: '/raices/thumbnail-8.webp',
    alt: 'Vista del árbol y la copa.',
    aspect: 'square',
    url: 'https://www.tiktok.com/@raicesdeareco/video/7610135858087251208',
    platform: 'tiktok',
  },
] as const;
