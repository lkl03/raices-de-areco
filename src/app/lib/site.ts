export const sectionIds = {
  home: 'inicio',
  about: 'marca',
  pieces: 'piezas',
  values: 'diferenciales',
  editorial: 'identidad',
  contact: 'contacto'
} as const;

export const navItems = [
  {label: 'sobre la marca', href: `#${sectionIds.about}`},
  {label: 'piezas', href: `#${sectionIds.pieces}`},
  {label: 'contacto', href: `#${sectionIds.contact}`}
] as const;

export const contactLinks = {
  instagram: 'https://www.instagram.com/raices_____deareco/',
  // Reemplazar por el número real del cliente cuando esté definido.
  whatsapp:
    'https://wa.me/5490000000000?text=Hola%20Ra%C3%ADces%20de%20Areco%2C%20quiero%20hacer%20una%20consulta.'
} as const;

export const brand = {
  name: 'Raíces de Areco',
  location: 'San Antonio de Areco',
  hero: {
    eyebrow: 'oficio local · series cortas · mirada contemporánea',
    statement: 'Piezas que conservan el pulso de lo hecho a mano.',
    body:
      'Una presencia cálida, honesta y contemporánea para una marca nacida del trabajo atento, la materia noble y el ritmo propio de Areco.',
    ctaPrimary: 'Ver piezas',
    ctaSecondary: 'Abrir Instagram',
    note:
      'No se trata de producir más. Se trata de hacer mejor: con tiempo, criterio y una identidad que se reconoce sin esfuerzo.'
  },
  about: {
    label: 'Sobre la marca',
    title: 'Hecho con cercanía, pensado para durar.',
    paragraphs: [
      'Raíces de Areco reúne oficio, sensibilidad y una forma de hacer que no corre detrás de la tendencia. Cada pieza nace de un proceso cuidado, con atención real sobre los materiales, las terminaciones y el vínculo con quien la elige.',
      'La propuesta no busca imponerse: invita. Tiene algo local, algo sereno y algo profundamente humano, y esa misma lógica es la que guía la experiencia digital.'
    ],
    aside:
      'Lo artesanal, cuando está bien hecho, no mira al pasado: le da espesor al presente.'
  },
  pieces: {
    label: 'Piezas',
    title: 'Un catálogo que se siente más editorial que comercial.',
    intro:
      'La selección se presenta como universo visual: objetos, texturas, series pequeñas y detalles que piden ser vistos de cerca.'
  },
  values: {
    label: 'Diferenciales',
    title: 'Una marca chica, sí. Improvisada, no.',
    intro:
      'La información se presenta como manifiesto breve, sin íconos genéricos ni argumentos de venta vacíos. Todo está pensado para reforzar percepción, no para empujar una conversión artificial.'
  },
  editorial: {
    label: 'Identidad',
    quote:
      'Hay marcas que buscan llamar la atención. Otras eligen quedarse en la memoria.',
    body:
      'Raíces de Areco pertenece a la segunda categoría: una presencia cálida, silenciosa y precisa, donde la forma acompaña al fondo y cada decisión transmite oficio.'
  },
  contact: {
    label: 'Contacto',
    title: 'Hablemos con calma.',
    body:
      'Si querés consultar disponibilidad, pedir más fotos o abrir una conversación sobre una pieza puntual, este cierre baja el tono y mantiene la cercanía de la marca.',
    whatsappTitle: 'Conversar por WhatsApp',
    whatsappBody:
      'Canal directo para consultas, disponibilidad y pedidos especiales, sin fricción ni vueltas innecesarias.',
    instagramTitle: 'Seguir el universo de marca',
    instagramBody:
      'Instagram funciona como extensión natural de la identidad: proceso, materia, detalles y nuevas piezas en un mismo recorrido visual.'
  },
  footer: {
    note:
      'Diseño editorial, ritmo visual y una presencia digital coherente con la marca.'
  }
} as const;

export const pieceItems = [
  {
    title: 'Materia noble',
    caption:
      'Formas simples, textura visible y una paleta que acompaña sin invadir.',
    image: '/raices/piece-01.svg',
    alt: 'Composición editorial con piezas artesanales y superficies de tonos tierra.'
  },
  {
    title: 'Series cortas',
    caption:
      'Objetos pensados para habitar, regalar y volverse parte de la rutina.',
    image: '/raices/piece-02.svg',
    alt: 'Mesa con piezas en series cortas, textiles y detalles cálidos.'
  },
  {
    title: 'Detalle presente',
    caption:
      'Terminaciones, etiquetas, superficies y pequeños gestos que construyen identidad.',
    image: '/raices/piece-03.svg',
    alt: 'Detalle de packaging y pieza artesanal con composición editorial.'
  }
] as const;

export const valueItems = [
  {
    number: '01',
    title: 'Producción local',
    body:
      'Hecho en Areco, con tiempos y decisiones que respetan el proceso y el origen de cada pieza.'
  },
  {
    number: '02',
    title: 'Trabajo artesanal',
    body:
      'La mano aparece donde tiene que aparecer: en la selección del material, la textura y la terminación.'
  },
  {
    number: '03',
    title: 'Atención personalizada',
    body:
      'Cada consulta se responde de forma cercana, sin automatismos ni fórmulas de venta prefabricadas.'
  },
  {
    number: '04',
    title: 'Criterio visual',
    body:
      'La identidad no es un adorno. Ordena, distingue y vuelve reconocible a la marca en todos sus puntos de contacto.'
  }
] as const;
