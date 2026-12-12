import {
  IMG_COALHO,
  IMG_EMPANADO_PARMESAO,
  IMG_QUEIJO_DO_REINO,
  IMG_ROMEU_JULIETA,
  IMG_TRADICIONAL,
  IMG_ZERO_LACTOSE,
} from './productImages';
import {
  IMG_BAGUETE as IMG_BAGUETE_D,
  IMG_COXINHA as IMG_COXINHA_D,
  IMG_CROSTATA as IMG_CROSTATA_D,
  IMG_PIZZA as IMG_PIZZA_D,
  IMG_TORTINHA as IMG_TORTINHA_D,
  IMG_WAFFLE as IMG_WAFFLE_D,
} from './productImagesDerivados';
import { IMG_HISTORIA_LOJA, IMG_PREPARO_CASA } from './sectionImages';

export interface ProductItem {
  id: string;
  name: string;
  shortName: string;
  category: 'pao-de-queijo' | 'derivado';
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

export const SEQUENCE_FRAMES = [
  `${import.meta.env.BASE_URL}src/assets/images/seq_01_pao_inteiro_1797027366344.jpg`,
  `${import.meta.env.BASE_URL}src/assets/images/seq_02_pao_rachando_1797027365559.jpg`,
  `${import.meta.env.BASE_URL}src/assets/images/seq_05_aberto_fumaca_1797027366792.jpg`,
  `${import.meta.env.BASE_URL}src/assets/images/seq_04_queijo_escorrendo_1797027366397.jpg`,
] as const;

export const IMAGES = {
  heroMain: SEQUENCE_FRAMES[0],
  artesanalHands: SEQUENCE_FRAMES[1],
  saboresBoard: SEQUENCE_FRAMES[2],
  derivadosCoxinha: SEQUENCE_FRAMES[3],
  derivadosPizza: SEQUENCE_FRAMES[3],
  floatingPao: SEQUENCE_FRAMES[0],
  historia: IMG_HISTORIA_LOJA,
  preparo: IMG_PREPARO_CASA,
} as const;

export const SECTIONS: SectionAnchor[] = [
  { id: 'hero', label: 'O que é isso?', theme: 'light' },
  { id: 'artesanal', label: 'Como é feito?', theme: 'dark' },
  { id: 'pilares', label: 'Tem trigo?', theme: 'light' },
  { id: 'sabores', label: 'Quais sabores?', theme: 'dark' },
  { id: 'derivados', label: 'Só bolinha?', theme: 'dark' },
  { id: 'compartilhar', label: 'Onde fica?', theme: 'light' },
];

export const HERO_STEPS = [
  { num: '01', label: 'É polvilho?', targetId: 'artesanal' },
  { num: '02', label: 'É queijo mesmo?', targetId: 'artesanal' },
  { num: '03', label: 'Tem glúten?', targetId: 'pilares' },
  { num: '04', label: 'Quanto custa?', targetId: 'sabores' },
  { num: '05', label: 'Só tem bolinha?', targetId: 'derivados' },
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

export const QUERIDINHOS: ProductItem[] = [
  {
    id: 'tradicional',
    name: 'Tradicional Mineiro',
    shortName: 'Tradicional',
    category: 'pao-de-queijo',
    price: 29.6,
    priceLabel: 'ref. R$ 29,60',
    unitInfo: 'Pacote artesanal congelado',
    description:
      'É o pão de queijo clássico que todo mundo conhece desde 2010. Se você ficou na dúvida de qual pedir, pede esse que não tem como dar errado.',
    ingredients: 'Polvilho doce e azedo, queijo meia cura ralado, ovos frescos, leite, óleo vegetal e sal.',
    prepAirFryer: '180°C por 12 a 15 minutos, direto do freezer (sem descongelar e sem encostar um no outro).',
    prepForno: 'Forno pré-aquecido a 200°C por 25 a 30 minutos até ficar dourado.',
    image: IMG_TRADICIONAL,
    imageAlt: 'Pão de queijo tradicional mineiro aberto com queijo derretido e fumaça quente',
  },
  {
    id: 'romeu-julieta',
    name: 'Romeu e Julieta com Goiabada',
    shortName: 'Romeu e Julieta',
    category: 'pao-de-queijo',
    price: 36.5,
    priceLabel: 'ref. R$ 36,50',
    unitInfo: 'Pacote recheado artesanal',
    description:
      'É pão de queijo salgado recheado com goiabada derretida dentro. Sim, queijo com doce funciona muito bem junto — confia.',
    ingredients: 'Massa tradicional de polvilho e queijo meia cura recheada com goiabada cremosa artesanal.',
    prepAirFryer: '180°C por 13 a 15 minutos. Espera 2 minutos antes de morder pra não queimar a língua na goiabada.',
    prepForno: 'Forno pré-aquecido a 190°C–200°C por 25 minutos em forma sem untar.',
    image: IMG_ROMEU_JULIETA,
    imageAlt: 'Pão de queijo artesanal aberto ao meio com recheio cremoso',
  },
  {
    id: 'queijo-do-reino',
    name: 'Pão de Queijo do Reino',
    shortName: 'Queijo do Reino',
    category: 'pao-de-queijo',
    price: 35.9,
    priceLabel: 'ref. R$ 35,90',
    unitInfo: 'Edição especial Recife',
    description:
      'Feito com Queijo do Reino de verdade. Tem gosto bem mais intenso e marcante porque, adivinha só, tem bastante Queijo do Reino na massa.',
    ingredients: 'Polvilho selecionado, Queijo do Reino curado ralado, queijo minas padrão, ovos, leite e sal.',
    prepAirFryer: '180°C por 12 a 14 minutos direto do congelador.',
    prepForno: 'Forno pré-aquecido a 200°C por 24 a 28 minutos até dourar a casca.',
    image: IMG_QUEIJO_DO_REINO,
    imageAlt: 'Pão de queijo do Reino aberto com queijo derretido',
  },
  {
    id: 'coalho',
    name: 'Pão de Queijo de Coalho',
    shortName: 'Coalho',
    category: 'pao-de-queijo',
    price: 26.9,
    priceLabel: 'ref. R$ 26,90',
    unitInfo: 'Pacote artesanal regional',
    description:
      'Botamos cubinhos de queijo coalho nordestino na massa mineira. Fica com pontinhos tostados e uma mordida mais firme do que o normal.',
    ingredients: 'Polvilho doce e azedo, queijo coalho nordestino de qualidade, ovos frescos, leite, óleo e sal.',
    prepAirFryer: '185°C por 12 a 15 minutos até os pedacinhos de coalho darem uma tostada.',
    prepForno: 'Forno pré-aquecido a 200°C por 25 minutos até dourar.',
    image: IMG_COALHO,
    imageAlt: 'Pão de queijo de coalho artesanal quentinho',
  },
  {
    id: 'empanado-parmesao',
    name: 'Empanado com Parmesão',
    shortName: 'Empanado Parmesão',
    category: 'pao-de-queijo',
    price: 41.0,
    priceLabel: 'ref. R$ 41,00',
    unitInfo: 'Crosta extra crocante',
    description:
      'Achou que queijo só por dentro era pouco? A gente passou ele no parmesão ralado grosso por fora também pra fazer casquinha super crocante.',
    ingredients: 'Massa tradicional de queijo minas envolta em queijo parmesão curado ralado grosso.',
    prepAirFryer: '180°C por 12 minutos — fica de olho porque o parmesão de fora doura rápido.',
    prepForno: 'Forno pré-aquecido a 190°C por 22 a 26 minutos até a casca ficar bem crocante.',
    image: IMG_EMPANADO_PARMESAO,
    imageAlt: 'Pão de queijo empanado com queijo parmesão crocante',
  },
  {
    id: 'zero-lactose',
    name: 'Zero Lactose',
    shortName: 'Zero Lactose',
    category: 'pao-de-queijo',
    price: 28.9,
    priceLabel: 'ref. R$ 28,90',
    unitInfo: 'Leveza sem abrir mão do sabor',
    description:
      'Para quem não pode com lactose não ter que ficar só olhando os outros comerem pão de queijo quente na mesa.',
    ingredients: 'Polvilho selecionado, queijo curado zero lactose, leite zero lactose, ovos frescos, óleo vegetal e sal.',
    prepAirFryer: '180°C por 12 a 14 minutos direto do congelador.',
    prepForno: 'Forno pré-aquecido a 200°C por 25 minutos.',
    image: IMG_ZERO_LACTOSE,
    imageAlt: 'Pão de queijo zero lactose dourado e aerado',
  },
];

export const DERIVADOS: ProductItem[] = [
  {
    id: 'coxinha-pao-queijo',
    name: 'Coxinha de Frango',
    shortName: 'Coxinha de Frango',
    category: 'derivado',
    price: 34.0,
    priceLabel: 'ref. R$ 34,00',
    unitInfo: 'Com massa de pão de queijo · Assada',
    description:
      'É uma coxinha de frango normal por dentro, só que trocamos a massa de trigo por massa de pão de queijo e assamos em vez de fritar no óleo.',
    ingredients: 'Massa de polvilho e queijo minas curado, peito de frango desfiado, temperos naturais da casa.',
    prepAirFryer: '180°C por 14 a 16 minutos direto do congelador até a casquinha dourar.',
    prepForno: 'Forno pré-aquecido a 200°C por 28 a 32 minutos.',
    image: IMG_COXINHA_D,
    imageAlt: 'Pão de queijo aberto com queijo derretendo e fumaça quente',
  },
  {
    id: 'pizza-pao-queijo',
    name: 'Pizza de Pão de Queijo',
    shortName: 'Pizza',
    category: 'derivado',
    price: 38.0,
    priceLabel: 'ref. R$ 38,00',
    unitInfo: 'Base artesanal sem glúten',
    description:
      'Achatamos a massa de pão de queijo pra virar disco de pizza e botamos molho de tomate com queijo por cima. Sim, existe pizza de pão de queijo.',
    ingredients: 'Base de polvilho e queijo curado, molho de tomate artesanal, muçarela e ervas selecionadas.',
    prepAirFryer: '180°C por 8 a 10 minutos (tamanho individual) até o queijo de cima borbulhar.',
    prepForno: 'Forno pré-aquecido a 210°C por 15 a 18 minutos.',
    image: IMG_PIZZA_D,
    imageAlt: 'Massa artesanal de pão de queijo aberta com queijo derretendo',
  },
  {
    id: 'baguete-pao-queijo',
    name: 'Baguete de Pão de Queijo',
    shortName: 'Baguete',
    category: 'derivado',
    price: 32.0,
    priceLabel: 'ref. R$ 32,00',
    unitInfo: 'Perfeita para sanduíches ou tábuas',
    description:
      'É a mesma massa, só que comprida igual uma baguete pra você cortar no meio, passar manteiga ou rechear igual sanduíche.',
    ingredients: 'Massa clássica de polvilho escaldado com queijo curado e queijo gratinado por cima.',
    prepAirFryer: '180°C por 12 minutos (se não couber inteira no cesto, corta no meio antes).',
    prepForno: 'Forno pré-aquecido a 200°C por 25 minutos.',
    image: IMG_BAGUETE_D,
    imageAlt: 'Pão de queijo artesanal aberto mostrando textura interna elástica',
  },
  {
    id: 'waffle-pao-queijo',
    name: 'Waffle de Pão de Queijo',
    shortName: 'Waffle',
    category: 'derivado',
    price: 29.0,
    priceLabel: 'ref. R$ 29,00',
    unitInfo: 'Alvéolos crocantes por fora',
    description:
      'Prensamos a massa na máquina de waffle pra ela ficar toda quadriculada e crocante, cheia de espacinho pra derreter manteiga ou doce de leite.',
    ingredients: 'Polvilho doce e azedo, queijo meia cura, ovos frescos, leite e manteiga.',
    prepAirFryer: '180°C por 5 a 7 minutos direto do freezer só pra voltar a ficar crocante.',
    prepForno: 'Forno pré-aquecido a 200°C por 10 a 12 minutos direto na grelha.',
    image: IMG_WAFFLE_D,
    imageAlt: 'Derivado de massa de pão de queijo dourado',
  },
  {
    id: 'crostata-pao-queijo',
    name: 'Crostata Mineira',
    shortName: 'Crostata',
    category: 'derivado',
    price: 31.0,
    priceLabel: 'ref. R$ 31,00',
    unitInfo: 'Lâmina rústica crocante',
    description:
      'Abrimos a massa bem fininha e assamos até ficar dura e estaladiça igual torradinha de queijo pra quebrar com a mão e comer com patê.',
    ingredients: 'Polvilho selecionado, queijo curado ralado fino, manteiga e toque de ervas.',
    prepAirFryer: '175°C por 6 a 8 minutos até ficar bem sequinha.',
    prepForno: 'Forno pré-aquecido a 190°C por 12 a 15 minutos.',
    image: IMG_CROSTATA_D,
    imageAlt: 'Massa crocante de queijo assada',
  },
  {
    id: 'tortinha-queijo-reino',
    name: 'Tortinha de Queijo do Reino',
    shortName: 'Tortinha do Reino',
    category: 'derivado',
    price: 39.0,
    priceLabel: 'ref. R$ 39,00',
    unitInfo: 'Massa leve e recheio cremoso',
    description:
      'Uma cestinha feita com massa de pão de queijo sem trigo e enchida com creme bem forte de Queijo do Reino que derrete quente.',
    ingredients: 'Base de polvilho e manteiga, creme artesanal de Queijo do Reino curado e toque de noz-moscada.',
    prepAirFryer: '175°C por 12 a 14 minutos até dourar em cima.',
    prepForno: 'Forno pré-aquecido a 190°C por 22 a 25 minutos.',
    image: IMG_TORTINHA_D,
    imageAlt: 'Recheio cremoso de queijo derretendo',
  },
];

export const HISTORICAL_METRICS = [
  {
    value: '15+ anos',
    label: 'sem fechar nos Aflitos',
    note: 'Começou em 2010, não foi ontem',
  },
  {
    value: '30 mil+*',
    label: 'pães de queijo por mês*',
    note: '*estimativa histórica de referência',
  },
  {
    value: '15+ produtos',
    label: 'que não são só bolinha',
    note: 'Tem coxinha, pizza, waffle e mais',
  },
  {
    value: '100%',
    label: 'sem farinha de trigo',
    note: 'Massa de polvilho mesmo (sem glúten)',
  },
];

export const LOCAL_REPUTATION = [
  { platform: 'Google', score: '~4,9 / 5', detail: 'Nota dada por quem realmente foi lá' },
  { platform: 'Tripadvisor', score: '~4,5 / 5', detail: 'Sem precisar inventar depoimento' },
  { platform: 'Facebook', score: '~4,5 / 5', detail: 'Gente de verdade do bairro' },
];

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
  instagramHandle: '@mineirissimo.recife',
  instagramHref: 'https://instagram.com/mineirissimo.recife',
};
