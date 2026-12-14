export const BUSINESS = {
  slug: 'malucas-pizza-portimao',
  name: "MaLuca's Pizza",
  shortName: "MaLuca's",
  tagline: 'Pizzas artesanais salgadas e doces, pão de alho recheado e bebidas geladas em Portimão — take-away e entregas sem comissões.',
  city: 'Portimão',
  neighborhood: 'Portimão · Take-away & Delivery',
  address: 'R. do Moinho, Bloco A, Loja 10 · 8500-343 Portimão',
  hoursText: 'Seg–Qui 18h–23h · Sex–Dom 18h–23h50',
  openHours: { start: 18, end: 23.85 },
  openLabel: 'Aberto agora',
  closedLabel: 'Abre às 18h',
  rating: '5,0',
  ratingLabel: '5,0 no Google · Portimão',
  whatsapp: '351964176216',
  whatsappDisplay: '+351 964 176 216',
  mapsUrl:
    "https://www.google.com/maps/place/MaLuca%27s+Pizza/data=!4m7!3m6!1s0xd1b29ca1f4cd423:0x3a3e51d454e6f41e!8m2!3d37.143608!4d-8.5350463!16s%2Fg%2F11mynhv5pm!19sChIJI9RMH8opGw0RHvTmVNRRPjo?authuser=0&hl=pt-PT",
  heroImage: '/images/hero-malucas.webp',
  logoImage: '/images/logo.jpg',
  searchPlaceholder: 'Pesquisar pizza, catupiry, pão de alho, bebidas...',
  emptySearchHint: 'Experimente procurar por MaLucas, Pepperoni, Frango, Nutella ou Super Bock.',
  primaryCta: { label: 'Pizzas Salgadas', categoryId: 'salgadas', i18n: { en: 'Savory Pizzas', es: 'Pizzas Saladas' } },
  secondaryCta: { label: 'Pizzas Doces', categoryId: 'doces', i18n: { en: 'Sweet Pizzas', es: 'Pizzas Dulces' } },
  orderTypes: [
    { id: 'retirada', label: 'Take-away (Recolha)', i18n: { en: 'Take-away (Pickup)', es: 'Recogida en tienda' } },
    { id: 'delivery', label: 'Delivery (Entrega)', i18n: { en: 'Home Delivery', es: 'Entrega a domicilio' } },
  ],
  payments: ['MB Way', 'Multibanco', 'Dinheiro'],
  paymentSummary: 'MB Way · Multibanco · Dinheiro',
  deliveryFeeNote: 'IVA incluído à taxa legal em vigor. Taxa e tempo de entrega confirmados no WhatsApp consoante a zona em Portimão.',
  highlights: [
    'Pizzas M (8,90 €) e G (12,90 €) com extras (+1,00 €)',
    'Salgadas, Doces (Nutella, Oreo, Banoffee) e Pão de Alho Recheado',
    'Encomendas diretas no WhatsApp — zero comissões de apps',
  ],
  tutorialTitle: "Como funciona a ementa da MaLuca's Pizza",
  tutorialSteps: [
    {
      iconName: 'Utensils',
      title: '1. Escolha os seus pratos',
      text: 'Navegue pelas Pizzas Salgadas, Doces, Entradas e Bebidas, escolha o tamanho (M ou G) e os extras favoritos.',
    },
    {
      iconName: 'ShoppingBag',
      title: '2. Selecione Take-away ou Delivery',
      text: 'Indique se prefere recolher na loja ou receber em casa em Portimão e escolha o método de pagamento (MB Way, Multibanco ou Dinheiro).',
    },
    {
      iconName: 'MessageCircle',
      title: '3. Encomenda pronta no WhatsApp',
      text: 'O pedido chega estruturado diretamente no WhatsApp oficial da MaLuca’s Pizza — sem comissões e sem confusão.',
    },
  ],
}

const PIZZA_SIZE_OPTION = {
  id: 'tamanho',
  label: 'Tamanho da Pizza',
  type: 'single',
  required: true,
  default: 0,
  choices: [
    { label: 'Média (M)', price: 0 },
    { label: 'Grande (G)', price: 4.0 },
  ],
}

const SALTY_EXTRAS_OPTION = {
  id: 'extras',
  label: 'Extras (+1,00 € cada)',
  type: 'multi',
  max: 4,
  choices: [
    { label: 'Bacon', price: 1.0 },
    { label: 'Queijo Cheddar', price: 1.0 },
    { label: 'Queijo Catupiry', price: 1.0 },
    { label: 'Pepperoni', price: 1.0 },
    { label: 'Calabresa', price: 1.0 },
    { label: 'Fiambre', price: 1.0 },
    { label: 'Nachos', price: 1.0 },
    { label: 'Cogumelos', price: 1.0 },
    { label: 'Azeitonas', price: 1.0 },
    { label: 'Ananás', price: 1.0 },
    { label: 'Cebola', price: 1.0 },
    { label: 'Ovo', price: 1.0 },
  ],
}

const SWEET_EXTRAS_OPTION = {
  id: 'extras-doce',
  label: 'Extras Doces (+1,00 € cada)',
  type: 'multi',
  max: 3,
  choices: [
    { label: 'Nutella extra', price: 1.0 },
    { label: 'Leite condensado', price: 1.0 },
    { label: 'Oreo triturado', price: 1.0 },
    { label: 'Paçoca', price: 1.0 },
    { label: 'Banana', price: 1.0 },
    { label: 'Doce de leite', price: 1.0 },
  ],
}

export const CATEGORIES = [
  { id: 'salgadas', name: 'Pizzas Salgadas', i18n: { en: 'Savory Pizzas', es: 'Pizzas Saladas' } },
  { id: 'doces', name: 'Pizzas Doces', i18n: { en: 'Sweet Pizzas', es: 'Pizzas Dulces' } },
  { id: 'entradas', name: 'Entradas', i18n: { en: 'Starters', es: 'Entrantes' } },
  { id: 'bebidas', name: 'Bebidas', i18n: { en: 'Drinks', es: 'Bebidas' } },
]

export const CROSS_SELL_DRINK_IDS = ['refri-15l', 'refri-33cl', 'super-bock', 'agua-50cl']
export const FEATURED_IDS = ['malucas', 'frango-catupiry', 'bbq', 'nutella']

const eurFormatter = new Intl.NumberFormat('pt-PT', { style: 'currency', currency: 'EUR' })

export function formatBRL(value) {
  return eurFormatter.format(Number(value) || 0).replace(/\u00a0/g, ' ')
}

export function isOpenNow() {
  try {
    const parts = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Europe/Lisbon',
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23',
    }).formatToParts(new Date())
    const h = Number(parts.find((p) => p.type === 'hour')?.value || 0)
    const m = Number(parts.find((p) => p.type === 'minute')?.value || 0)
    const now = h + m / 60
    return now >= 18 && now <= 23.85
  } catch {
    return true
  }
}

export const ITEMS = [
  // PIZZAS SALGADAS
  {
    id: 'malucas',
    category: 'salgadas',
    featured: true,
    tag: 'Assinatura da Casa',
    name: '15 · MaLucas',
    desc: 'Molho de tomate, queijo mozzarella, bacon crocante, cebola, pimenta calabresa, nachos, queijo cheddar e orégãos.',
    price: 8.9,
    image: '/images/malucas-especial.webp',
    options: [PIZZA_SIZE_OPTION, SALTY_EXTRAS_OPTION],
  },
  {
    id: 'frango-catupiry',
    category: 'salgadas',
    featured: true,
    tag: 'Mais Pedida',
    name: '16 · Frango com Catupiry',
    desc: 'Molho de tomate, queijo mozzarella, frango desfiado temperado, queijo catupiry cremoso e orégãos.',
    price: 8.9,
    image: '/images/frango-catupiry.webp',
    options: [PIZZA_SIZE_OPTION, SALTY_EXTRAS_OPTION],
  },
  {
    id: 'bbq',
    category: 'salgadas',
    featured: true,
    tag: 'Destaque',
    name: '13 · BBQ',
    desc: 'Molho de tomate, queijo mozzarella, frango, bacon, molho barbecue fumado e orégãos.',
    price: 8.9,
    image: '/images/bbq.webp',
    options: [PIZZA_SIZE_OPTION, SALTY_EXTRAS_OPTION],
  },
  {
    id: 'pepperoni',
    category: 'salgadas',
    name: '05 · Pepperoni',
    desc: 'Molho de tomate, queijo mozzarella, fatias generosas de pepperoni e orégãos.',
    price: 8.9,
    image: '/images/pepperoni.webp',
    options: [PIZZA_SIZE_OPTION, SALTY_EXTRAS_OPTION],
  },
  {
    id: 'calabresa',
    category: 'salgadas',
    name: '06 · Calabresa',
    desc: 'Molho de tomate, queijo mozzarella, calabresa fatiada, cebola e orégãos.',
    price: 8.9,
    image: '/images/calabresa.webp',
    options: [PIZZA_SIZE_OPTION, SALTY_EXTRAS_OPTION],
  },
  {
    id: 'portuguesa',
    category: 'salgadas',
    name: '10 · Portuguesa',
    desc: 'Molho de tomate, queijo mozzarella, fiambre, ovo, cebola, azeitonas e orégãos.',
    price: 8.9,
    image: '/images/portuguesa.webp',
    options: [PIZZA_SIZE_OPTION, SALTY_EXTRAS_OPTION],
  },
  {
    id: 'quatro-queijos',
    category: 'salgadas',
    name: '04 · 4 Queijos',
    desc: 'Molho de tomate, queijo mozzarella, edam, cheddar, parmesão e orégãos.',
    price: 8.9,
    image: '/images/quatro-queijos.webp',
    options: [PIZZA_SIZE_OPTION, SALTY_EXTRAS_OPTION],
  },
  {
    id: 'mozzarella',
    category: 'salgadas',
    name: '01 · Mozzarella',
    desc: 'Molho de tomate artesanal, queijo mozzarella derretido e orégãos.',
    price: 8.9,
    image: '/images/mozzarella.webp',
    options: [PIZZA_SIZE_OPTION, SALTY_EXTRAS_OPTION],
  },
  {
    id: 'deluxe',
    category: 'salgadas',
    tag: 'Completa',
    name: '08 · Deluxe',
    desc: 'Molho de tomate, queijo mozzarella, pepperoni, fiambre, bacon, cebola, pimentos, cogumelos, azeitonas e orégãos.',
    price: 8.9,
    image: '/images/deluxe.webp',
    options: [PIZZA_SIZE_OPTION, SALTY_EXTRAS_OPTION],
  },
  {
    id: 'vegetariana',
    category: 'salgadas',
    name: '09 · Vegetariana',
    desc: 'Molho de tomate, queijo mozzarella, cebola, tomate, pimentos, cogumelos, milho, azeitonas e orégãos.',
    price: 8.9,
    image: '/images/vegetariana.webp',
    options: [PIZZA_SIZE_OPTION, SALTY_EXTRAS_OPTION],
  },
  {
    id: 'atum',
    category: 'salgadas',
    name: '12 · Atum',
    desc: 'Molho de tomate, queijo mozzarella, atum selecionado, cebola, azeitonas e orégãos.',
    price: 8.9,
    image: '/images/atum.webp',
    options: [PIZZA_SIZE_OPTION, SALTY_EXTRAS_OPTION],
  },
  {
    id: 'monte-sua-pizza',
    category: 'salgadas',
    tag: '3 Ingredientes',
    name: 'Monte a Sua Pizza',
    desc: 'Base de molho de tomate, queijo mozzarella e orégãos + escolha 3 ingredientes à sua medida (inclui também Fiambre, Bacon, Tropical, Havaiana ou Chouriço).',
    price: 8.9,
    image: '/images/monte-sua-pizza.webp',
    options: [
      PIZZA_SIZE_OPTION,
      {
        id: 'base-3',
        label: 'Escolha até 3 ingredientes inclusos',
        type: 'multi',
        required: true,
        max: 3,
        choices: [
          { label: 'Bacon' },
          { label: 'Fiambre' },
          { label: 'Pepperoni' },
          { label: 'Calabresa' },
          { label: 'Chouriço' },
          { label: 'Frango' },
          { label: 'Atum' },
          { label: 'Queijo Cheddar / Edam / Parmesão' },
          { label: 'Nachos' },
          { label: 'Ananás' },
          { label: 'Cogumelos' },
          { label: 'Azeitonas' },
          { label: 'Milho / Pimentos / Cebola / Tomate' },
          { label: 'Molho Barbecue' },
        ],
      },
      SALTY_EXTRAS_OPTION,
    ],
  },

  // PIZZAS DOCES
  {
    id: 'nutella',
    category: 'doces',
    featured: true,
    tag: 'Favorita',
    name: '17 · Nutella',
    desc: 'Massa artesanal quentinha com queijo mozzarella e creme de Nutella generoso.',
    price: 8.9,
    image: '/images/nutella.webp',
    options: [PIZZA_SIZE_OPTION, SWEET_EXTRAS_OPTION],
  },
  {
    id: 'oreo',
    category: 'doces',
    tag: 'Crocante',
    name: '18 · Oreo',
    desc: 'Queijo mozzarella, leite condensado cremoso e bolacha Oreo triturada.',
    price: 8.9,
    image: '/images/oreo.webp',
    options: [PIZZA_SIZE_OPTION, SWEET_EXTRAS_OPTION],
  },
  {
    id: 'banoffee',
    category: 'doces',
    name: '20 · Banoffee (ou Paçoca)',
    desc: 'Queijo mozzarella, banana, doce de leite, biscoito triturado e canela — ou escolha a versão 19 · Paçoca.',
    price: 8.9,
    image: '/images/banoffee.webp',
    options: [
      PIZZA_SIZE_OPTION,
      {
        id: 'versao-doce',
        label: 'Escolha o sabor',
        type: 'single',
        required: true,
        default: 0,
        choices: [
          { label: '20 · Banoffee (banana, doce de leite e canela)' },
          { label: '19 · Paçoca (leite condensado e paçoca)' },
        ],
      },
      SWEET_EXTRAS_OPTION,
    ],
  },

  // ENTRADAS
  {
    id: 'pao-alho',
    category: 'entradas',
    name: '21 · Pão de Alho',
    desc: 'Massa de pizza fresca assada no forno, pasta de alho aromática e orégãos.',
    price: 2.5,
    image: '/images/pao-alho.webp',
  },
  {
    id: 'pao-alho-recheado',
    category: 'entradas',
    tag: 'Campeão',
    name: '22/23 · Pão de Alho c/ Queijo ou Recheado',
    desc: 'Massa de pizza, pasta de alho e orégãos — escolha com Queijo (3,50 €) ou Recheado com mozzarella + mix de queijos (4,00 €).',
    price: 3.5,
    image: '/images/pao-alho-recheado.webp',
    options: [
      {
        id: 'tipo-pao',
        label: 'Escolha a versão',
        type: 'single',
        required: true,
        default: 1,
        choices: [
          { label: '22 · Pão de Alho com Queijo (mozzarella e cheddar)', price: 0 },
          { label: '23 · Pão de Alho Recheado (recheado + mix de queijos)', price: 0.5 },
        ],
      },
    ],
  },

  // BEBIDAS
  {
    id: 'refri-15l',
    category: 'bebidas',
    name: 'Refrigerante 1.5L',
    desc: 'Garrafa 1,5L bem gelada para acompanhar a pizza em casa.',
    price: 3.5,
    image: '/images/refri-15l.webp',
    options: [
      {
        id: 'sabor-15l',
        label: 'Sabor (1.5L)',
        type: 'single',
        required: true,
        default: 0,
        choices: [
          { label: 'Coca-Cola' },
          { label: 'Coca-Zero' },
          { label: 'Guaraná Antarctica' },
          { label: 'Ice Tea Pêssego' },
          { label: 'Ice Tea Limão' },
          { label: 'Sumol Laranja' },
          { label: 'Sprite' },
        ],
      },
    ],
  },
  {
    id: 'refri-33cl',
    category: 'bebidas',
    name: 'Refrigerante Lata 33cl',
    desc: 'Lata 33cl bem fresca — Coca-Cola, Guaraná Antarctica, Sumol, Sprite ou Ice Tea.',
    price: 2.5,
    image: '/images/refri-33cl.webp',
    options: [
      {
        id: 'sabor-33cl',
        label: 'Sabor (33cl)',
        type: 'single',
        required: true,
        default: 0,
        choices: [
          { label: 'Coca-Cola' },
          { label: 'Coca-Zero' },
          { label: 'Guaraná Antarctica' },
          { label: 'Sumol Laranja' },
          { label: 'Sprite' },
          { label: 'Ice Tea Limão' },
          { label: 'Ice Tea Pêssego' },
        ],
      },
    ],
  },
  {
    id: 'compal-33cl',
    category: 'bebidas',
    name: 'Compal 33cl',
    desc: 'Sumo Compal 33cl bem fresco — Pêssego ou Manga/Laranja.',
    price: 2.5,
    image: '/images/compal.webp',
    options: [
      {
        id: 'sabor-compal',
        label: 'Sabor Compal',
        type: 'single',
        required: true,
        default: 0,
        choices: [{ label: 'Compal Pêssego' }, { label: 'Compal Manga/Laranja' }],
      },
    ],
  },
  {
    id: 'super-bock',
    category: 'bebidas',
    name: 'Super Bock 33cl',
    desc: 'Cerveja Super Bock 33cl bem gelada.',
    price: 2.5,
    image: '/images/super-bock.webp',
  },
  {
    id: 'agua-50cl',
    category: 'bebidas',
    name: 'Água 50cl',
    desc: 'Água mineral natural 50cl.',
    price: 1.5,
    image: '/images/agua.webp',
  },
]
