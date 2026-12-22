// Verified business information for Jaiswal Tempo Service (JTS), Ayodhya.
// Sources: the business banner supplied by the owner, the phone number and
// services confirmed by the owner, and the public Google Maps listing title
// and address (resolved from https://maps.app.goo.gl/Q8eydVXuhHzCV3zp8).
// Business hours, email, prices, fleet size and reviews are NOT published
// because they have not been confirmed. The owner can add hours, email,
// service areas, gallery items and testimonials from the Owner Dashboard.

export const BUSINESS = {
  name: 'Jaiswal Tempo Service',
  shortName: 'JTS',
  alternateName: ['JTS', 'Jaiswal Tampo Service'],
  tagline: 'Safe Journey... Our Priority...',
  phone: '+916306281618',
  phoneDisplay: '+91 63062 81618',
  phoneLocal: '6306281618',
  whatsapp: '916306281618',
  email: '',
  address: {
    line: 'Civil Line, Alokpuri Colony, Lajpat Nagar, Salarpur',
    locality: 'Faizabad (Ayodhya)',
    region: 'Uttar Pradesh',
    postalCode: '224001',
    country: 'IN',
    display:
      'Civil Line, Alokpuri Colony, Lajpat Nagar, Salarpur, Faizabad (Ayodhya), Uttar Pradesh 224001',
  },
  mapsUrl: 'https://maps.app.goo.gl/Q8eydVXuhHzCV3zp8?g_st=aw',
  mapsEmbedUrl:
    'https://www.google.com/maps?q=Jaiswal+tempo+service+Ayodhya,+Civil+line,+Alokpuri+Colony,+Lajpat+Nagar,+Salarpur,+Faizabad,+Uttar+Pradesh+224001&output=embed',
};

export const DEFAULT_SITE_URL = 'https://o3ir1l.vercel.app';
export const OG_IMAGE_PATH = '/og/jaiswal-tempo-service-ayodhya.jpg';
export const DAYS = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
];

export const SERVICES = [
  {
    key: 'goods',
    path: '/goods-transportation',
    name: 'Goods Transportation',
    navName: 'Goods Transportation',
    icon: 'truck',
    summary:
      'Tempo, pickup and mini truck transport for household goods, furniture, shop stock and commercial consignments.',
    image: {
      base: 'indian-mini-truck-goods-transport-ayodhya',
      widths: [480, 768, 940],
      width: 940,
      height: 627,
      alt: 'Indian mini truck carrying goods on a highway',
    },
    faqCategory: 'goods',
    waKey: 'goods',
  },
  {
    key: 'house',
    path: '/house-shifting',
    name: 'House Shifting',
    navName: 'House Shifting',
    icon: 'home',
    summary:
      'Careful tempo and mini truck transport for furniture, appliances, boxes and household goods when you move home.',
    image: {
      base: 'house-shifting-loading-furniture-tempo-ayodhya',
      widths: [480, 768, 940],
      width: 940,
      height: 627,
      alt: 'Furniture being loaded into a moving vehicle for a house shift',
    },
    faqCategory: 'house-shifting',
    waKey: 'house',
  },
  {
    key: 'commercial',
    path: '/commercial-transportation',
    name: 'Commercial Goods Transportation',
    navName: 'Commercial Transportation',
    icon: 'store',
    summary:
      'Goods movement for shops, traders, offices and small businesses — from a one-time consignment to regular requirements.',
    image: {
      base: 'commercial-goods-delivery-van-ayodhya',
      widths: [480, 768, 940],
      width: 940,
      height: 627,
      alt: 'Delivery worker unloading cartons of commercial goods from a van',
    },
    faqCategory: 'commercial',
    waKey: 'commercial',
  },
  {
    key: 'pickup',
    path: '/tempo-pickup-service',
    name: 'Tempo & Pickup Services',
    navName: 'Tempo & Pickup Services',
    icon: 'package',
    summary:
      'All types of pickup and tempo requirements — single items, small loads, market stock and short local trips.',
    image: {
      base: 'cargo-three-wheeler-pickup-ayodhya',
      widths: [480, 768, 940],
      width: 940,
      height: 624,
      alt: 'Cargo three-wheeler pickup vehicle used for small goods loads',
    },
    faqCategory: 'pickup',
    waKey: 'pickup',
  },
];

// Fallback profile used when the live site data API is unavailable. These are
// the same verified values seeded into the business_profile table.
export const FALLBACK_PROFILE = {
  id: 1,
  name: BUSINESS.name,
  tagline: BUSINESS.tagline,
  phone: BUSINESS.phone,
  whatsapp: BUSINESS.whatsapp,
  email: '',
  address_line: BUSINESS.address.line,
  address_locality: BUSINESS.address.locality,
  address_region: BUSINESS.address.region,
  address_postal_code: BUSINESS.address.postalCode,
  maps_url: BUSINESS.mapsUrl,
  hours: [],
  hours_note: '',
};
