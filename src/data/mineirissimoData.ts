// Modelo 01 — dados do site Mineiríssimo Recife
// Fotos REAIS do site oficial (DatoCMS). Preços SÓ do cardápio público
// da loja no Instagram (post de 24/09/2026). Nada de preço "ref." inventado.

import { IMG_QUEIJO_DO_REINO } from './productImages';
import { IMG_HISTORIA_LOJA } from './sectionImages';

const datocms = (file: string) =>
  `https://www.datocms-assets.com/199257/${file}?w=900&auto=format,compress&q=75`;

export const IMG_TRADICIONAL_REAL = datocms('1776892337-pao-de-queijo.jpg');
export const IMG_COALHO_REAL = datocms('1779200000-pao-de-queijo-coalho.jpeg');
export const IMG_ROMEU_JULIETA_REAL = datocms('1786129509-romeu-e-julieta.jpeg');
export const IMG_EMPANADO_REAL = datocms('1779204640-empanado_gpt_bg.png');
export const IMG_COXINHA_REAL = datocms('1776891042-coxinha.png');
export const IMG_CROSTATA_REAL = datocms('1775650761-crostata.png');
export const IMG_BAGUETE_REAL = datocms('1776891201-baguete.jpg');
export const IMG_PIZZA_REAL = datocms('1777897224-pizza-calabresa-mussarela.jpeg');
export const IMG_FIBRAS_REAL = datocms('1779316283-pao-de-queijo-com-fibras.jpeg');
export const IMG_ZERO_LACTOSE_REAL = datocms('1786133373-pao-de-queijo-zero-lactose-edited.jpeg');

export interface ProductItem {
  id: string;
  name: string;
  shortName: string;
  category: 'pao-de-queijo' | 'derivado';
  /** Preço em reais. 0 = sem preço público confirmado: não exibir valor. */
  price: number;
  priceLabel: string;
  unitInfo: string;
  description: string;
  ingredients: string;
  prepAirFryer: string;
  prepForno: string;
  image: string;
  imageAlt: string;
}

export interface ArtisanalStep {
  id: string;
  index: string;
  label: string;
  title: string;
  description: string;
  detail: string;
}

export interface SectionAnchor {
  id: string;
  label: string;
  theme: 'light' | 'dark';
}

export const SECTIONS: SectionAnchor[] = [
  { id: 'hero', label: 'Procurando um trem bão?', theme: 'light' },
  { id: 'como-faz', label: 'Do jeito que a gente faz', theme: 'dark' },
  { id: 'cardapio', label: 'Pra escolher o seu', theme: 'light' },
  { id: 'historia', label: 'Nossa história', theme: 'light' },
  { id: 'visita', label: 'Vem conhecer', theme: 'light' },
];

export const ARTISANAL_STEPS: ArtisanalStep[] = [
  {
    id: 'massa',
    index: '01',
    label: 'Vai polvilho?',
    title: 'Vai polvilho de mandioca e água quente. Parece simples porque é.',
    description:
      'A gente mesmo escalda polvilho doce e azedo na cozinha dos Aflitos, em vez de misturar pó pronto de fábrica com água da torneira.',
    detail: 'Preparo diário manual, sem mistura industrial pronta.',
  },
  {
    id: 'queijo',
    index: '02',
    label: 'É queijo mesmo?',
    title: 'Sim, tem gosto de queijo porque tem queijo ralado dentro.',
    description:
      'Não usamos essência artificial sabor queijo nem amido disfarçado. Quando você abre o pão de queijo e ele estica, é queijo curado de verdade derretendo.',
    detail: 'Queijos mineiros e nordestinos ralados na hora.',
  },
  {
    id: 'puro',
    index: '03',
    label: 'Tem conservante?',
    title: 'Não precisa de química porque já inventaram o freezer.',
    description:
      'Zero conservante e zero corante. A gente enrola na mão e congela rápido logo em seguida — assim dura no seu congelador sem ingrediente com nome de remédio.',
    detail: 'Do nosso balcão direto pro seu congelador.',
  },
  {
    id: 'assado',
    index: '04',
    label: 'É frito no óleo?',
    title: 'Nunca é frito. Vai pro forno ou Air Fryer e pronto.',
    description:
      'Você tira direto do freezer, bota pra assar sem óleo nenhum e a própria massa estufa sozinha, deixando casquinha fina fora e miolo macio dentro.',
    detail: 'Fica pronto em poucos minutos na sua casa.',
  },
];

// Cardápio Modelo 01: pão de queijo em primeiro lugar + 4 produtos. Preços
// só os do cardápio público da loja no Instagram (24/09/2026). Coxinha e
// Queijo do Reino não tinham preço público: sem valor exibido. Site de
// apresentação: imagem gerada é aceitável (Queijo do Reino).
export const MENU_PRODUCTS: ProductItem[] = [
  {
    id: 'tradicional',
    name: 'Pão de Queijo Tradicional',
    shortName: 'Tradicional',
    category: 'pao-de-queijo',
    price: 31.0,
    priceLabel: 'R$ 31,00',
    unitInfo: 'Pré-assados · 12 unidades',
    description:
      'O clássico, dourado por fora e macio por dentro. É o que todo mundo pede quando chega aqui pela primeira vez.',
    ingredients: 'Polvilho doce e azedo, queijo meia cura ralado, ovos frescos, leite, óleo vegetal e sal.',
    prepAirFryer: '180°C por 12 a 15 minutos, direto do freezer (sem descongelar e sem encostar um no outro).',
    prepForno: 'Forno pré-aquecido a 200°C por 25 a 30 minutos até ficar dourado.',
    image: IMG_TRADICIONAL_REAL,
    imageAlt: 'Pão de queijo tradicional mineiro aberto com queijo derretido',
  },
  {
    id: 'queijo-do-reino',
    name: 'Pão de Queijo do Reino',
    shortName: 'Queijo do Reino',
    category: 'pao-de-queijo',
    price: 0,
    priceLabel: 'Confirmar no WhatsApp',
    unitInfo: 'Pão de queijo · Queijo do reino',
    description:
      'Pão de queijo do reino. O clássico, com o sabor marcante do queijo do reino.',
    ingredients: 'Polvilho doce e azedo, queijo do reino ralado, ovos frescos, leite, óleo vegetal e sal.',
    prepAirFryer: '180°C por 12 a 15 minutos, direto do freezer (sem descongelar e sem encostar um no outro).',
    prepForno: 'Forno pré-aquecido a 200°C por 25 a 30 minutos até ficar dourado.',
    image: IMG_QUEIJO_DO_REINO,
    imageAlt: 'Pão de queijo do reino aberto com queijo derretido',
  },
  {
    id: 'coxinha-pao-queijo',
    name: 'Coxinha de Pão de Queijo',
    shortName: 'Coxinha',
    category: 'derivado',
    price: 0,
    priceLabel: 'Confirmar no WhatsApp',
    unitInfo: 'Com massa de pão de queijo · Assada, não frita',
    description:
      'Frango desfiado dentro de massa de pão de queijo, assada — não frita. Crocante por fora, cremosa por dentro.',
    ingredients: 'Massa de polvilho e queijo minas curado, peito de frango desfiado, temperos naturais da casa.',
    prepAirFryer: '180°C por 14 a 16 minutos direto do congelador até a casquinha dourar.',
    prepForno: 'Forno pré-aquecido a 200°C por 28 a 32 minutos.',
    image: IMG_COXINHA_REAL,
    imageAlt: 'Coxinha feita com massa de pão de queijo, dourada e assada',
  },
  {
    id: 'pizza-pao-queijo',
    name: 'Pizza de Pão de Queijo',
    shortName: 'Pizza',
    category: 'derivado',
    price: 19.9,
    priceLabel: 'a partir de R$ 19,90',
    unitInfo: 'Mussarela R$ 19,90 · Calabresa R$ 22,90 · Trio Queijos R$ 24,90',
    description:
      'A massa de pão de queijo virou disco de pizza. Molho de tomate, queijo derretendo e uma borda que a gente come até o fim.',
    ingredients: 'Base de polvilho e queijo curado, molho de tomate artesanal, muçarela e ervas selecionadas.',
    prepAirFryer: '180°C por 8 a 10 minutos (tamanho individual) até o queijo de cima borbulhar.',
    prepForno: 'Forno pré-aquecido a 210°C por 15 a 18 minutos.',
    image: IMG_PIZZA_REAL,
    imageAlt: 'Pizza feita com base de massa de pão de queijo, com queijo derretido',
  },
  {
    id: 'crostata-pao-queijo',
    name: 'Crostata Mineira',
    shortName: 'Crostata',
    category: 'derivado',
    price: 29.9,
    priceLabel: 'R$ 29,90',
    unitInfo: '12 unidades',
    description:
      'Finíssima e crocante, pra quebrar com a mão e comer com patê — ou pura, com café.',
    ingredients: 'Polvilho selecionado, queijo curado ralado fino, manteiga e toque de ervas.',
    prepAirFryer: '175°C por 6 a 8 minutos até ficar bem sequinha.',
    prepForno: 'Forno pré-aquecido a 190°C por 12 a 15 minutos.',
    image: IMG_CROSTATA_REAL,
    imageAlt: 'Crostata de massa de pão de queijo, fininha e crocante',
  },
];

// Compatibilidade com o código antigo: o cardápio agora é MENU_PRODUCTS.
export const QUERIDINHOS: ProductItem[] = MENU_PRODUCTS;
export const DERIVADOS: ProductItem[] = [];

export const HISTORY_TEXT =
  'A Mineiríssimo é uma empresa artesanal especializada em pão de queijo, com mais de 15 anos de história. Nasceu do amor pela culinária mineira e goiana e do desejo de compartilhar sabores autênticos, preparados como antigamente — com cuidado, tradição e ingredientes selecionados. As receitas não usam ingredientes químicos nem realçadores artificiais de sabor, e cada pão de queijo passa por uma cocção lenta e gradual: macio por dentro, crocante por fora.';

export const VISIT_PHOTO = IMG_HISTORIA_LOJA;
export const VISIT_PHOTO_ALT =
  'Fachada da loja Mineiríssimo no Recife';

export const HISTORY_PHOTO = IMG_COALHO_REAL;
export const HISTORY_PHOTO_ALT =
  'Pão de queijo de coalho artesanal, feito na loja dos Aflitos, no Recife';

export const STORE_INFO = {
  brand: 'MINEIRÍSSIMO | RECIFE',
  address: 'Rua Manuel de Carvalho, 471, Aflitos, Recife-PE',
  hours: [
    { days: 'Segunda', time: '09h–18h' },
    { days: 'Terça a Sexta', time: '09h–19h' },
    { days: 'Sábado', time: '09h–13h' },
  ],
  whatsappDisplay: '(81) 9.9627-2423',
  whatsappHref: 'https://wa.me/5581996272423',
  whatsappMessageHref:
    'https://wa.me/5581996272423?text=Oi!%20Quero%20fazer%20um%20pedido%20na%20Mineir%C3%ADssimo.',
  instagramHandle: '@mineirissimo.recife',
  instagramHref: 'https://instagram.com/mineirissimo.recife',
  mapsHref:
    'https://www.google.com/maps/search/?api=1&query=Mineir%C3%ADssimo%2C+Rua+Manuel+de+Carvalho%2C+471%2C+Aflitos%2C+Recife-PE',
  directionsHref:
    'https://www.google.com/maps/dir/?api=1&destination=Rua+Manuel+de+Carvalho%2C+471%2C+Aflitos%2C+Recife-PE',
};
