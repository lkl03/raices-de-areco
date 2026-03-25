export type Product = {
  slug: string;
  name: string;
  price: string;
  shortDescription: string;
  description: string;
  image: string;
  gallery: string[];
  whatsappText: string;
};

export const products: Product[] = [
  {
    slug: 'nueces-pecan',
    name: 'Nueces pecan',
    price: 'Precio a consultar',
    shortDescription: 'Directas de productor.',
    description: 'Nueces pecan directas de productor.',
    image: '/raices/product-pecan-1.webp',
    gallery: ['/raices/product-pecan-1.webp', '/raices/product-pecan-2.webp', '/raices/product-pecan-3.webp'],
    whatsappText: 'Hola! Quiero consultar por las nueces pecan.',
  },
  {
    slug: 'granola',
    name: 'Granola',
    price: 'Precio a consultar',
    shortDescription: 'Con nueces pecan y miel de campo.',
    description:
      'Granola con nueces pecan directas de productor, semillas de zapallo, girasol, lino, copos de maíz, aceite de coco y miel de campo.',
    image: '/raices/product-grano-1.webp',
    gallery: ['/raices/product-grano-1.webp', '/raices/product-grano-2.webp', '/raices/product-grano-3.webp'],
    whatsappText: 'Hola! Quiero consultar por la granola.',
  },
  {
    slug: 'garrapinada',
    name: 'Garrapiñada',
    price: 'Precio a consultar',
    shortDescription: 'De nuez pecan, con nueces directas de productor.',
    description: 'Garrapiñada de nuez pecan, con nueces pecan directas de productor.',
    image: '/raices/product-garra-1.webp',
    gallery: ['/raices/product-garra-1.webp', '/raices/product-garra-2.webp', '/raices/product-garra-3.webp'],
    whatsappText: 'Hola! Quiero consultar por la garrapiñada.',
  },
  {
    slug: 'nueces-banadas-en-chocolate',
    name: 'Nueces bañadas en chocolate',
    price: 'Precio a consultar',
    shortDescription: 'Con chocolate blanco y negro.',
    description: 'Nueces pecan directas de productor bañadas en chocolate blanco y negro.',
    image: '/raices/product-choco-1.webp',
    gallery: ['/raices/product-choco-1.webp', '/raices/product-choco-2.webp', '/raices/product-choco-3.webp'],
    whatsappText: 'Hola! Quiero consultar por las nueces bañadas en chocolate.',
  },
];

export const productsBySlug = Object.fromEntries(products.map((product) => [product.slug, product]));
