import type { NonAllCategory, Order, PaymentMethodId, Product } from '../types/store';

export function createChiffonVisual(
  title: string,
  subtitle: string,
  c1: string,
  c2: string,
  c3: string
): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 800" width="600" height="800">
    <defs>
      <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${c1}"/>
        <stop offset="55%" stop-color="${c2}"/>
        <stop offset="100%" stop-color="${c3}"/>
      </linearGradient>
      <linearGradient id="gold" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#f3e5ab"/>
        <stop offset="50%" stop-color="#d4af37"/>
        <stop offset="100%" stop-color="#aa7c11"/>
      </linearGradient>
      <pattern id="drape" width="40" height="800" patternUnits="userSpaceOnUse">
        <path d="M0 0 Q 20 400 0 800 M20 0 Q 40 400 20 800" stroke="rgba(255,255,255,0.16)" stroke-width="3" fill="none"/>
      </pattern>
    </defs>
    <rect width="600" height="800" fill="url(#bg)"/>
    <rect width="600" height="800" fill="url(#drape)"/>
    <circle cx="300" cy="340" r="230" fill="rgba(255,255,255,0.08)"/>
    <g transform="translate(300, 360)">
      <path d="M-65 -195 C-45 -175, 45 -175, 65 -195 L85 -125 C55 -105, -55 -105, -85 -125 Z" fill="rgba(255,255,255,0.22)" stroke="url(#gold)" stroke-width="3"/>
      <path d="M-65 -195 C-115 -185, -125 -130, -85 -125" fill="rgba(255,255,255,0.18)" stroke="url(#gold)" stroke-width="2.5"/>
      <path d="M65 -195 C115 -185, 125 -130, 85 -125" fill="rgba(255,255,255,0.18)" stroke="url(#gold)" stroke-width="2.5"/>
      <rect x="-72" y="-118" width="144" height="14" rx="7" fill="url(#gold)"/>
      <path d="M-72 -104 C-130 20, -205 160, -230 265 C-140 285, 140 285, 230 265 C205 160, 130 20, 72 -104 Z" fill="rgba(255,255,255,0.16)" stroke="rgba(255,255,255,0.55)" stroke-width="2.5"/>
      <path d="M-40 -104 C-75 30, -125 165, -145 272" stroke="rgba(255,255,255,0.35)" stroke-width="2" fill="none"/>
      <path d="M0 -104 L0 278" stroke="rgba(255,255,255,0.4)" stroke-width="2" fill="none"/>
      <path d="M40 -104 C75 30, 125 165, 145 272" stroke="rgba(255,255,255,0.35)" stroke-width="2" fill="none"/>
      <path d="M-155 95 Q 0 125 155 95" stroke="url(#gold)" stroke-width="2.5" fill="none"/>
    </g>
    <rect x="170" y="34" width="260" height="36" rx="18" fill="rgba(38,13,22,0.65)" stroke="url(#gold)" stroke-width="1.5"/>
    <text x="300" y="57" font-family="sans-serif" font-size="15" font-weight="bold" fill="#f3e5ab" text-anchor="middle" letter-spacing="2">AMEN CHIFFON</text>
    <rect x="40" y="675" width="520" height="88" rx="22" fill="rgba(38,13,22,0.72)" stroke="rgba(212,175,55,0.5)" stroke-width="1.5"/>
    <text x="300" y="713" font-family="sans-serif" font-size="22" font-weight="bold" fill="#ffffff" text-anchor="middle">${title}</text>
    <text x="300" y="742" font-family="sans-serif" font-size="14" fill="#f3e5ab" text-anchor="middle">${subtitle}</text>
  </svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

export function createPerfumeVisual(title: string, subtitle: string): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 800" width="600" height="800">
    <defs>
      <linearGradient id="pbg" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#260d16"/>
        <stop offset="50%" stop-color="#4a1c2a"/>
        <stop offset="100%" stop-color="#1a080f"/>
      </linearGradient>
      <linearGradient id="pgold" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#fef3c7"/>
        <stop offset="50%" stop-color="#d4af37"/>
        <stop offset="100%" stop-color="#926a11"/>
      </linearGradient>
      <linearGradient id="amber" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="rgba(243,229,171,0.55)"/>
        <stop offset="100%" stop-color="rgba(212,175,55,0.85)"/>
      </linearGradient>
    </defs>
    <rect width="600" height="800" fill="url(#pbg)"/>
    <circle cx="300" cy="360" r="220" fill="rgba(212,175,55,0.12)"/>
    <g transform="translate(300, 385)">
      <rect x="-36" y="-210" width="72" height="58" rx="10" fill="url(#pgold)"/>
      <rect x="-22" y="-152" width="44" height="24" fill="#d4af37" opacity="0.85"/>
      <rect x="-112" y="-128" width="224" height="288" rx="34" fill="rgba(255,255,255,0.12)" stroke="url(#pgold)" stroke-width="3.5"/>
      <rect x="-92" y="-70" width="184" height="212" rx="22" fill="url(#amber)"/>
      <rect x="-66" y="-24" width="132" height="118" rx="14" fill="rgba(38,13,22,0.85)" stroke="url(#pgold)" stroke-width="2"/>
      <text x="0" y="25" font-family="serif" font-size="22" font-weight="bold" fill="#f3e5ab" text-anchor="middle">AMEN</text>
      <text x="0" y="54" font-family="sans-serif" font-size="13" fill="#ffffff" text-anchor="middle" letter-spacing="3">PARFUM</text>
    </g>
    <rect x="170" y="34" width="260" height="36" rx="18" fill="rgba(255,255,255,0.08)" stroke="url(#pgold)" stroke-width="1.5"/>
    <text x="300" y="57" font-family="sans-serif" font-size="15" font-weight="bold" fill="#f3e5ab" text-anchor="middle" letter-spacing="2">AMEN PERFUME</text>
    <rect x="40" y="675" width="520" height="88" rx="22" fill="rgba(255,255,255,0.08)" stroke="rgba(212,175,55,0.5)" stroke-width="1.5"/>
    <text x="300" y="713" font-family="sans-serif" font-size="22" font-weight="bold" fill="#ffffff" text-anchor="middle">${title}</text>
    <text x="300" y="742" font-family="sans-serif" font-size="14" fill="#f3e5ab" text-anchor="middle">${subtitle}</text>
  </svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

export const CATEGORY_LABELS: Record<NonAllCategory, string> = {
  perfume: 'አሜን ሽቶ',
  evening: 'የድግስ እና ሰርግ',
  casual: 'የዕለት ተዕለት',
  floral: 'ባለ አበባ',
};

export const FALLBACK_DRESS_VISUALS = [
  createChiffonVisual('ሐምራዊ የሽፎን ቀሚስ #1', 'ልዩ የድግስ እና የሰርግ ሽፎን', '#6b21a8', '#9333ea', '#4c1d95'),
  createChiffonVisual('ሮዝ እና ሐምራዊ አበባ #2', 'ማራኪ ባለ አበባ የሽፎን ቀሚስ', '#be185d', '#db2777', '#831843'),
  createChiffonVisual('ቀይ የድግስ የሽፎን ቀሚስ #3', 'ለልዩ ፕሮግራሞች የሚሆን ቀይ ሽፎን', '#b91c1c', '#ef4444', '#7f1d1d'),
  createChiffonVisual('አረንጓዴ እና ወርቃማ #4', 'ክብ ሽፎን ባለ ወርቃማ ዝንጉርጉር', '#14532d', '#15803d', '#854d0e'),
  createChiffonVisual('ኤመራልድ አረንጓዴ #5', 'ቀለል ያለ የዕለት ተዕለት ሽፎን', '#065f46', '#059669', '#064e3b'),
  createChiffonVisual('ቀይ እና ነጭ ጥለት #6', 'ዘመናዊ ባለ ጥለት የሽፎን ቀሚስ', '#991b1b', '#e11d48', '#334155'),
];

export const DEFAULT_PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'ሐምራዊ የሽፎን ቀሚስ #1',
    category: 'evening',
    categoryName: 'የድግስ እና ሰርግ',
    price: 3500,
    image: '/assets/aistudio/img_20251128_182416_103-768x960_345a2d31.jpg',
    badge: 'አዲስ',
  },
  {
    id: 2,
    name: 'ሮዝ እና ሐምራዊ አበባ ሽፎን #2',
    category: 'floral',
    categoryName: 'ባለ አበባ',
    price: 3500,
    image: '/assets/aistudio/img_20251128_175336_109-768x960_08036b35.jpg',
    badge: 'አዲስ',
  },
  {
    id: 3,
    name: 'ቀይ የድግስ የሽፎን ቀሚስ #3',
    category: 'evening',
    categoryName: 'የድግስ እና ሰርግ',
    price: 3500,
    image: '/assets/aistudio/img_20251128_175500_712-768x960_e67eb242.jpg',
    badge: 'ልዩ ዲዛይን',
  },
  {
    id: 4,
    name: 'አረንጓዴ እና ወርቃማ ሽፎን #4',
    category: 'evening',
    categoryName: 'የድግስ እና ሰርግ',
    price: 3500,
    image: '/assets/aistudio/img_20251128_175105_697-768x960_aff87209.jpg',
    badge: 'አዲስ',
  },
  {
    id: 5,
    name: 'ኤመራልድ አረንጓዴ ሽፎን #5',
    category: 'casual',
    categoryName: 'የዕለት ተዕለት',
    price: 3500,
    image: '/assets/aistudio/img_20251128_175100_768-768x960_db6b89af.jpg',
    badge: 'አዲስ',
  },
  {
    id: 6,
    name: 'ወርቃማ የሽፎን ቀሚስ #6',
    category: 'floral',
    categoryName: 'ባለ አበባ',
    price: 3500,
    image: '/assets/aistudio/silvana_mehari_official-20251206-0029-768x957_f38af7eb.jpg',
    badge: 'አዲስ',
  },
  {
    id: 7,
    name: 'ፍሬንች ኢሴንስ ኦውራ እና ብሉም ሽቶ (French Essence)',
    category: 'perfume',
    categoryName: 'አሜን ሽቶ',
    price: 2800,
    image: '/assets/aistudio/SQUARE-AURA-_-BLOOM-6_7ef7480d.jpg',
    badge: 'አሜን ሽቶ',
  },
  {
    id: 8,
    name: 'ላታፋ ኢክሌር ፐርፍዩም (Lattafa Eclaire)',
    category: 'perfume',
    categoryName: 'አሜን ሽቶ',
    price: 2900,
    image: '/assets/aistudio/images__15__87065fff.jpeg',
    badge: 'አሜን ሽቶ',
  },
  {
    id: 9,
    name: 'ቂሳ ፒንክ ሽቶ (Qissa Pink)',
    category: 'perfume',
    categoryName: 'አሜን ሽቶ',
    price: 2750,
    image: '/assets/aistudio/__57_b6db6010.jpeg',
    badge: 'አሜን ሽቶ',
  },
  {
    id: 10,
    name: 'አርማፍ ኦዲሲ ኦውድ ቦዲ ስፕሬይ (Armaf Odyssey)',
    category: 'perfume',
    categoryName: 'አሜን ሽቶ',
    price: 1850,
    image: '/assets/aistudio/10336712982660_Armaf_Odyssey_Aoud_Edition_Body_Spray_03_upright_pedestal_ff93f508.jpeg',
    badge: 'አሜን ሽቶ',
  },
  {
    id: 11,
    name: 'አርማፍ ሞሜንቶ ፍለር እና ክለብ ደ ኑዊ',
    category: 'perfume',
    categoryName: 'አሜን ሽቶ',
    price: 2200,
    image: '/assets/aistudio/61pey84dJPL._AC_UF894_1000_QL80__7ccdf3b2.jpg',
    badge: 'አሜን ሽቶ',
  },
  {
    id: 12,
    name: 'አርማፍ ሃይ ስትሪት እና ቫኒቲ ፌም',
    category: 'perfume',
    categoryName: 'አሜን ሽቶ',
    price: 2100,
    image: '/assets/aistudio/1_5d6d78fc-6b94-4aba-8e99-fad5a144e163_1024x1024_fa1b6c10.jpeg',
    badge: 'አሜን ሽቶ',
  },
  {
    id: 13,
    name: 'አርማፍ ብሉ ሆም ቦዲ ሚስት (250ml x2)',
    category: 'perfume',
    categoryName: 'አሜን ሽቶ',
    price: 2400,
    image: '/assets/aistudio/041_ee83f200-4399-49cb-a428-966dd16defce_1024x1024_be4c15ef.jpeg',
    badge: 'አሜን ሽቶ',
  },
  {
    id: 14,
    name: 'ኡስትራ ቫይብ እና አኳ ሽቶ (Ustraa Duo)',
    category: 'perfume',
    categoryName: 'አሜን ሽቶ',
    price: 2600,
    image: '/assets/aistudio/images__14__7127e0d2.jpeg',
    badge: 'አሜን ሽቶ',
  },
  {
    id: 15,
    name: 'አክስ ፋይን ፍራግራንስ ስፕሬይ (AXE Collection)',
    category: 'perfume',
    categoryName: 'አሜን ሽቶ',
    price: 1650,
    image: '/assets/aistudio/81O6H6PzTbL_3022ab13.jpg',
    badge: 'አሜን ሽቶ',
  },
  {
    id: 16,
    name: 'ኦልድ ስፓይስ ሪፍሬሽ ዲዮዶራንት (Old Spice)',
    category: 'perfume',
    categoryName: 'አሜን ሽቶ',
    price: 1450,
    image: '/assets/aistudio/OldSpice1_80fe6b56.jpg',
    badge: 'አሜን ሽቶ',
  },
];

export const DEFAULT_ORDERS: Order[] = [
  {
    id: 'ORD-101',
    customerName: 'ሜሮን ታደሰ',
    phone: '0911223344',
    address: 'ኦሮሚያ ክልል - ሁሩታ (Huruta)',
    paymentMethod: 'በቴሌብር (Telebirr) መክፈያ',
    txId: 'BL9482710',
    total: 3500,
    items: 'ሐምራዊ የሽፎን ቀሚስ #1 (M x1)',
    status: 'አዲስ ትዕዛዝ',
    date: 'ዛሬ',
  },
];

export const ETHIOPIA_LOCATIONS: Record<string, string[]> = {
  'ኦሮሚያ ክልል': [
    'ሁሩታ (Huruta)',
    'አዳማ / ናዝሬት',
    'ቢሾፍቱ / ደብረ ዘይት',
    'ጅማ',
    'ሻሸመኔ',
    'ነቀምቴ',
    'አምቦ',
    'ባሌ ሮቤ',
    'ወሊሶ',
    'ሞጆ',
    'መቱ',
    'ባቱ / ዝዋይ',
    'ሌላ የኦሮሚያ ከተማ',
  ],
  'አዲስ አበባ': [
    'ቦሌ',
    'ፒያሳ / አራዳ',
    'ሜክሲኮ / ቂርቆስ',
    'ካዛንቺስ',
    'CMC',
    'መገናኛ',
    'የካ / ኮተቤ',
    'ጉለሌ',
    'ልደታ',
    'ንፋስ ስልክ / ላፍቶ',
    'አቃቂ ቃሊቲ',
    'ሌላ የአዲስ አበባ ክፍለ ከተማ',
  ],
  'አማራ ክልል': [
    'ባህር ዳር',
    'ጎንደር',
    'ደሴ',
    'ኮምቦልቻ',
    'ደብረ ማርቆስ',
    'ደብረ ብርሃን',
    'ወልድያ',
    'ላሊበላ',
    'ፍኖተ ሰላም',
    'ሌላ የአማራ ከተማ',
  ],
  'ደቡብ ኢትዮጵያ ክልል': [
    'አርባ ምንጭ',
    'ወላይታ ሶዶ',
    'ጂንካ',
    'ሳውላ',
    'ካራት / ኮንሶ',
    'ሌላ የደቡብ ኢትዮጵያ ከተማ',
  ],
  'ማዕከላዊ ኢትዮጵያ ክልል': [
    'ሆሳዕና',
    'ወልቂጤ',
    'ዱራሜ',
    'አላባ ቁሊቶ',
    'ቡታጅራ',
    'ወራቤ',
    'ሌላ የማዕከላዊ ኢትዮጵያ ከተማ',
  ],
  'ሲዳማ ክልል': ['ሀዋሳ', 'ይርጋለም', 'አለታ ወንዶ', 'ዳዬ', 'ሌላ የሲዳማ ከተማ'],
  'ደቡብ ምዕራብ ኢትዮጵያ ክልል': [
    'ቦንጋ',
    'ሚዛን አማን',
    'ቴፒ',
    'ገብረ ጉራቻ / ዳውሮ',
    'ሌላ የደቡብ ምዕራብ ከተማ',
  ],
  'ትግራይ ክልል': ['መቀሌ', 'ሽሬ / ኢንዳስላሴ', 'አክሱም', 'አድዋ', 'አላማጣ', 'ውቅሮ', 'ሌላ የትግራይ ከተማ'],
  'ሶማሌ ክልል': ['ጅግጅጋ', 'ጎዴ', 'ቀብሪ ደሃር', 'ደገሃቡር', 'ሌላ የሶማሌ ክልል ከተማ'],
  'አፋር ክልል': ['ሰመራ', 'ሎጊያ', 'አዋሽ', 'ዱብቲ', 'ሌላ የአፋር ከተማ'],
  'ቤንሻንጉል ጉሙዝ ክልል': ['አሶሳ', 'መተከል / ግልገል በለስ', 'ካማሺ', 'ሌላ የቤንሻንጉል ከተማ'],
  'ጋምቤላ ክልል': ['ጋምቤላ ከተማ', 'አቦቦ', 'ኢታንግ', 'ሌላ የጋምቤላ ከተማ'],
  'ድሬዳዋ': ['ድሬዳዋ ከተማ', 'ገንደ ኮሬ', 'ሌላ የድሬዳዋ አካባቢ'],
  'ሐረሪ ክልል': ['ሐረር ከተማ', 'ጀላ', 'ሌላ የሐረሪ አካባቢ'],
};

export interface PaymentProviderInfo {
  id: PaymentMethodId;
  shortName: string;
  englishName: string;
  title: string;
  label: string;
  number: string;
  accentHex: string;
  titleColorClass: string;
}

export const PAYMENT_PROVIDERS: Record<PaymentMethodId, PaymentProviderInfo> = {
  telebirr: {
    id: 'telebirr',
    shortName: 'ቴሌብር',
    englishName: 'Telebirr',
    title: 'በቴሌብር (Telebirr) መክፈያ',
    label: 'የቴሌብር ስልክ ቁጥር:',
    number: '0926591108',
    accentHex: '#00a859',
    titleColorClass: 'text-[#00a859]',
  },
  cbe: {
    id: 'cbe',
    shortName: 'ንግድ ባንክ',
    englishName: 'CBE',
    title: 'በኢትዮጵያ ንግድ ባንክ (CBE) መክፈያ',
    label: 'የንግድ ባንክ አካውንት ቁጥር:',
    number: '1000569478457',
    accentHex: '#6a1b9a',
    titleColorClass: 'text-[#6a1b9a]',
  },
  boa: {
    id: 'boa',
    shortName: 'አቢሲኒያ ባንክ',
    englishName: 'Abyssinia',
    title: 'በአቢሲኒያ ባንክ (Abyssinia) መክፈያ',
    label: 'የአቢሲኒያ ባንክ አካውንት ቁጥር:',
    number: '98765432',
    accentHex: '#d97706',
    titleColorClass: 'text-[#d97706]',
  },
  dashen: {
    id: 'dashen',
    shortName: 'ዳሽን ባንክ',
    englishName: 'Dashen',
    title: 'በዳሽን ባንክ (Dashen Bank) መክፈያ',
    label: 'የዳሽን ባንክ አካውንት ቁጥር:',
    number: '5268345149011',
    accentHex: '#003366',
    titleColorClass: 'text-[#003366]',
  },
};
