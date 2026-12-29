export interface MerchantOffer {
  id: string;
  merchantName: string;
  area: string;
  distKm: number;
  price: number;
  deliveryMins: number;
  giftLabel: string;
  giftValue: number;
  stockQty: number;
  warranty: string;
}

export interface MobileProduct {
  id: string;
  brand: string;
  name: string;
  variant: string;
  price: number;
  category: 'new' | 'repick' | 'laptop' | 'accessory';
  image: string;
  highlights: string[];
  shopsCount: number;
  condition?: string;
  battery?: string;
  offers: MerchantOffer[];
}

export const CONSUMER_PRODUCTS: MobileProduct[] = [
  {
    id: 'pixel-10a',
    brand: 'Google',
    name: 'Google Pixel 10A',
    variant: '8GB / 128GB • Obsidian',
    price: 42999,
    category: 'new',
    image: 'https://fdn2.gsmarena.com/vv/bigpic/google-pixel-9a.jpg',
    highlights: ['Tensor G-series', '6.3" OLED 120Hz', '48MP OIS Camera', '5100mAh Battery'],
    shopsCount: 30,
    offers: [
      { id: 'o1', merchantName: 'Gunjan Mobile Hub', area: 'Gunjan, Vapi', distKm: 1.1, price: 42999, deliveryMins: 28, giftLabel: 'Back Cover + 9H Glass', giftValue: 699, stockQty: 3, warranty: '1 Year Brand Warranty' },
      { id: 'o2', merchantName: 'GIDC Gadget House', area: 'GIDC, Vapi', distKm: 2.9, price: 42499, deliveryMins: 42, giftLabel: '9H Glass', giftValue: 299, stockQty: 2, warranty: '1 Year Brand Warranty' },
      { id: 'o3', merchantName: 'Heena Telecom Plaza', area: 'Heena Arcade, Vapi', distKm: 1.6, price: 43199, deliveryMins: 22, giftLabel: 'Cover + Glass + 25W Adapter', giftValue: 1299, stockQty: 4, warranty: '1 Year Brand Warranty' },
    ],
  },
  {
    id: 'iqoo-15',
    brand: 'iQOO',
    name: 'iQOO 15',
    variant: '12GB / 256GB • Alpha',
    price: 67990,
    category: 'new',
    image: 'https://fdn2.gsmarena.com/vv/bigpic/vivo-iqoo-15.jpg',
    highlights: ['Flagship Gaming Chip', '144Hz AMOLED', '50MP OIS', '120W Fast Charge'],
    shopsCount: 30,
    offers: [
      { id: 'i1', merchantName: 'Vapi Flagship Hub', area: 'Heena Arcade, Vapi', distKm: 1.5, price: 67990, deliveryMins: 30, giftLabel: 'Gaming Trigger + Glass', giftValue: 1499, stockQty: 3, warranty: '1 Year Brand Warranty' },
      { id: 'i2', merchantName: 'Shreeji Mobiles', area: 'Char Rasta, Vapi', distKm: 2.0, price: 67690, deliveryMins: 50, giftLabel: '9H Glass', giftValue: 299, stockQty: 1, warranty: '1 Year Brand Warranty' },
    ],
  },
  {
    id: 'iphone-16',
    brand: 'Apple',
    name: 'iPhone 16',
    variant: '128GB • Black',
    price: 71900,
    category: 'new',
    image: 'https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-16.jpg',
    highlights: ['A18 Chip', '6.1" Super Retina', '48MP Fusion Camera', 'USB-C'],
    shopsCount: 18,
    offers: [
      { id: 'a1', merchantName: 'Royal Cell Point', area: 'Gunjan, Vapi', distKm: 0.9, price: 71900, deliveryMins: 25, giftLabel: 'Case + Tempered Glass', giftValue: 999, stockQty: 2, warranty: '1 Year Apple India' },
    ],
  },
  {
    id: 'moto-g86',
    brand: 'Motorola',
    name: 'Moto G86 Power',
    variant: '8GB / 128GB • Blue',
    price: 17274,
    category: 'new',
    image: 'https://fdn2.gsmarena.com/vv/bigpic/motorola-moto-g85.jpg',
    highlights: ['Long Battery Backup', '120Hz pOLED', 'Stereo Speakers', '5G Ready'],
    shopsCount: 24,
    offers: [
      { id: 'm1', merchantName: 'Express Mobile Desk', area: 'Gunjan, Vapi', distKm: 0.8, price: 17274, deliveryMins: 20, giftLabel: 'Matte Case + Glass', giftValue: 599, stockQty: 5, warranty: '1 Year Brand Warranty' },
    ],
  },
  {
    id: 'repick-ip13',
    brand: 'Apple',
    name: 'iPhone 13 (RePick)',
    variant: '128GB • Midnight',
    price: 27500,
    category: 'repick',
    condition: 'Everyday',
    battery: '84% (Check live)',
    image: 'https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-13.jpg',
    highlights: ['Previously Owned', 'Battery 84%', 'Bill Available', 'Inspect Before Pay'],
    shopsCount: 1,
    offers: [
      { id: 'r1', merchantName: 'Daman RePick Dealer', area: 'Nani Daman', distKm: 6.2, price: 27500, deliveryMins: 60, giftLabel: 'Clear Case', giftValue: 299, stockQty: 1, warranty: 'Counter check warranty' },
    ],
  },
  {
    id: 'repick-s24u',
    brand: 'Samsung',
    name: 'Galaxy S24 Ultra (RePick)',
    variant: '12GB / 256GB • Titanium',
    price: 68900,
    category: 'repick',
    condition: 'Pristine',
    battery: '94% (Check live)',
    image: 'https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-s24-ultra-5g-sm-s928-stylus.jpg',
    highlights: ['Previously Owned', 'S-Pen Included', 'Box & Bill', 'Inspect Before Pay'],
    shopsCount: 1,
    offers: [
      { id: 'r2', merchantName: 'Gunjan Mobile Hub', area: 'Gunjan, Vapi', distKm: 1.1, price: 68900, deliveryMins: 35, giftLabel: 'UV Tempered Glass', giftValue: 499, stockQty: 1, warranty: 'Counter check warranty' },
    ],
  },
];

export const ZONES = ['Gunjan, Vapi', 'Heena Arcade, Vapi', 'Char Rasta, Vapi', 'Chala, Vapi', 'GIDC, Vapi', 'Daman', 'Silvassa', 'Pardi', 'Valsad'];
