import type { Language } from '../types/printwell';

export const STUDIO_ASSETS = {
  heroLuxuryBox: '/src/assets/images/hero_luxury_box_1795880438861.jpg',
  heroStudioBackdrop: '/src/assets/images/hero_studio_backdrop_1795880437877.jpg',
  serviceCarton: '/src/assets/images/service_carton_packaging_1795880440909.jpg',
  serviceFinishing: '/src/assets/images/service_premium_finishing_1795880442971.jpg',
  serviceTags: '/src/assets/images/service_tags_labels_1795880443160.jpg',
  serviceCommercial: '/src/assets/images/service_commercial_print_1795880443452.jpg',
} as const;

export interface PortfolioCase {
  id: string;
  client: string;
  category: 'packaging' | 'finishing' | 'print';
  image: string;
  imagePosition?: string;
  year: string;
  printRun: string;
  specs: Record<Language, string>;
  title: Record<Language, string>;
  summary: Record<Language, string>;
  outcome: Record<Language, string>;
}

export const PORTFOLIO_CASES: PortfolioCase[] = [
  {
    id: 'chevrolet-key-folio',
    client: 'CHEVROLET',
    category: 'packaging',
    image: STUDIO_ASSETS.heroLuxuryBox,
    year: '2025',
    printRun: '12 000 шт',
    specs: {
      ru: 'Магнитная шкатулка 2.2 мм · Soft-Touch · Горячее тиснение золотом',
      uz: 'Magnitli quti 2.2 mm · Soft-Touch · Oltin folga bosma',
      en: '2.2mm Magnetic Rigid Box · Soft-Touch · 24K Hot Foil Stamping',
    },
    title: {
      ru: 'Премиальный бокс выдачи ключей VIP-класса',
      uz: 'VIP toifadagi avtomobil kalitlari uchun premium quti',
      en: 'VIP Vehicle Key Handover Presentation Box',
    },
    summary: {
      ru: 'Индивидуальный ложемент из плотного бархата EVA, идеальная геометрия крышки и тактильное покрытие Soft-Touch для дилерских центров Узбекистана.',
      uz: 'Oʻzbekiston dilerlik markazlari uchun zich EVA baxmal lojementi, aniq qopqoq geometriyasi va Soft-Touch qoplamali qadoq.',
      en: 'Custom-milled high-density EVA velvet insert, zero-gap magnetic lid geometry, and Soft-Touch lamination engineered for flagship showrooms.',
    },
    outcome: {
      ru: 'Серийная поставка за 14 дней',
      uz: '14 kunda seriyali yetkazib berish',
      en: '14-day full-batch turnaround',
    },
  },
  {
    id: 'sqb-private-card',
    client: 'SQB',
    category: 'finishing',
    image: STUDIO_ASSETS.serviceFinishing,
    imagePosition: 'object-bottom',
    year: '2025',
    printRun: '8 500 шт',
    specs: {
      ru: '3D Конгревное тиснение · Выборочный УФ-лак · Дизайнерский картон 400г',
      uz: '3D Kongrev bosma · Tanlab UV-lak · 400g dizayner kartoni',
      en: '3D Sculpted Embossing · Raised Spot UV · 400gsm Black Cotton Board',
    },
    title: {
      ru: 'Welcome-пакет для держателей карт SQB Private',
      uz: 'SQB Private karta egalari uchun Welcome-toʻplam',
      en: 'SQB Private Banking Metal Card Welcome Kit',
    },
    summary: {
      ru: 'Комбинация глубокого многоуровневого конгрева и глянцевого выборочного УФ-лака на бархатном чёрном картоне.',
      uz: 'Baxmal qora dizayner kartonida chuqur koʻp darajali kongrev va yaltiroq tanlab UV-lak uygʻunligi.',
      en: 'Multi-level sculptural blind embossing paired with high-gloss raised Spot UV varnish across velvety dyed-through obsidian board.',
    },
    outcome: {
      ru: 'Точность совмещения штампа ±0.1 мм',
      uz: 'Shtamp aniqligi ±0.1 mm',
      en: '±0.1mm die-register tolerance',
    },
  },
  {
    id: 'huawei-retail-series',
    client: 'HUAWEI',
    category: 'packaging',
    image: STUDIO_ASSETS.serviceCarton,
    year: '2024',
    printRun: '25 000 шт',
    specs: {
      ru: 'Микрогофра E-флют · Офсетная печать · Матовая ламинация',
      uz: 'Mikrogofra E-flyut · Ofset bosma · Mat laminatsiya',
      en: 'E-Flute Micro-Corrugated · Offset Litho · Matte Lamination',
    },
    title: {
      ru: 'Ритейл-упаковка для аксессуаров и промо-наборов',
      uz: 'Aksessuarlar va promo-toʻplamlar uchun riteyl qadoq',
      en: 'Flagship Retail Accessory & Launch Kit Packaging',
    },
    summary: {
      ru: 'Высокопрочная конструкция с идеальной цветопередачей фирменного пантона и защитой при логистике.',
      uz: 'Logistika paytida yuqori himoya va firma Pantone ranglarining aniq uzatilishini taʼminlovchi mustahkam konstruksiya.',
      en: 'High-crush-resistance structural dielines with Pantone-calibrated offset printing built for nationwide retail distribution.',
    },
    outcome: {
      ru: '0% брака на приёмке QC',
      uz: 'QC qabulida 0% nuqson',
      en: '0% defect rate on QC inspection',
    },
  },
  {
    id: 'elma-corporate-print',
    client: 'ELMA',
    category: 'print',
    image: STUDIO_ASSETS.serviceCommercial,
    year: '2025',
    printRun: '5 000 экз',
    specs: {
      ru: 'Швейцарский переплёт · Золотой обрез · Мелованная бумага 170г',
      uz: 'Shveytsariya muqovasi · Oltin qirra · 170g boʻrli qogʻoz',
      en: 'Swiss Open-Spine Binding · Gilded Edges · 170gsm Silk Art Paper',
    },
    title: {
      ru: 'Имиджевые каталоги и представительская полиграфия',
      uz: 'Imij kataloglari va vakillik poligrafiyasi',
      en: 'Executive Brand Catalogs & Gilded Stationery Suite',
    },
    summary: {
      ru: 'Коллекционные каталоги с открытым корешком и плотные визитки с золотым обрезом для международных выставок.',
      uz: 'Xalqaro koʻrgazmalar uchun ochiq muqovali kolleksion kataloglar va oltin qirrali zich tashrif qogʻozlari.',
      en: 'Architectural Swiss-bound lookbooks and heavy cotton business cards with hand-finished metallic gold edge gilding.',
    },
    outcome: {
      ru: 'Европейский стандарт ISO 12647',
      uz: 'ISO 12647 Yevropa standarti',
      en: 'ISO 12647 European color standard',
    },
  },
];

export const TRUSTED_CLIENTS = [
  'CHEVROLET',
  'HUAWEI',
  'SQB',
  'XAZNA',
  'ELMA',
  'AFKA',
] as const;
