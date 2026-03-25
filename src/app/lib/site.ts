export const brand = {
  name: 'Raíces de Areco',
  handle: '@raices_____deareco',
  instagram: 'https://www.instagram.com/raices_____deareco/',
  location: 'San Antonio de Areco',
  heroKicker: 'granola · mixes · paisaje',
  heroBody:
    'Campo, producto e identidad en un mismo recorrido.',
  aboutTitle: 'Quiénes somos',
  aboutBody:
    'Raíces de Areco reúne producto, paisaje y una forma simple de mostrar las cosas. La marca se reconoce en el campo, en el packaging y en una estética cálida, cercana y muy propia.',
  aboutSecondary:
    'La propuesta de esta web es respetar ese universo y ordenarlo en una presencia más clara, visual y profesional.',
  productsTitle: 'Productos',
  productsBody:
    'Una selección visual para mostrar algunas de las piezas que hoy forman parte de la marca.',
  contactTitle: 'Contacto',
  contactBody:
    'Para consultas, pedidos o para seguir de cerca el universo de la marca, Instagram sigue siendo el canal principal.',
} as const;

export const heroFrames = [
  {
    image: '/raices/thumbnail-3.webp',
    alt: 'Campo y espacio exterior vinculado al universo visual de Raíces de Areco.'
  },
  {
    image: '/raices/thumbnail-2.webp',
    alt: 'Camino entre árboles y paisaje natural vinculado a la identidad de Raíces de Areco.'
  }
] as const;

export const storyImages = [
  {
    image: '/raices/who-tree.jpg',
    alt: 'Vista aérea de un árbol en tonos cálidos.'
  },
  {
    image: '/raices/hero-3.webp',
    alt: 'Detalle de ramas y frutos en el campo.'
  },
  {
    image: '/raices/bbq.jpg',
    alt: 'Escena cotidiana al aire libre vinculada al universo de la marca.'
  }
] as const;

export const productCards = [
  {
    title: 'Granola',
    image: '/raices/product-granola.jpg',
    alt: 'Paquete de granola de Raíces de Areco sostenido en primer plano.',
    variant: 'tall' as const
  },
  {
    title: 'Bañadas en chocolate',
    image: '/raices/product-mix.jpg',
    alt: 'Packaging de bañadas en chocolate de Raíces de Areco.',
    variant: 'square' as const
  },
  {
    title: 'Mixes',
    image: '/raices/product-milanesa.jpg',
    alt: 'Selección de productos de Raíces de Areco sobre una mesa.',
    variant: 'square' as const
  },
  {
    title: 'Selección',
    image: '/raices/thumbnail-5.webp',
    alt: 'Bowl con mezcla de producto y packaging de Raíces de Areco.',
    variant: 'wide' as const
  },
  {
    title: 'Packaging',
    image: '/raices/product-grano-2.webp',
    alt: 'Detalle de packaging de Raíces de Areco sobre producto.',
    variant: 'wide' as const
  },
  {
    title: 'Frutos secos',
    image: '/raices/product-pecan.jpg',
    alt: 'Bolsa transparente con frutos secos de Raíces de Areco.',
    variant: 'square' as const
  }
] as const;
