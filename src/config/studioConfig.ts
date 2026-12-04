export type ServiceCategoryId =
  | 'signature-bridal'
  | 'hair-color'
  | 'skin-aesthetics'
  | 'party-glam';

export interface ServiceCategory {
  id: ServiceCategoryId;
  label: string;
  subtitle: string;
}

export interface ServiceItem {
  id: string;
  category: ServiceCategoryId;
  title: string;
  description: string;
  durationMins: number;
  pricePKR: number;
}

export interface LookbookItem {
  id: string;
  title: string;
  category: string;
  image: string;
  alt: string;
  aspectClass: string;
  offsetClass: string;
}

export interface BridalStep {
  index: string;
  title: string;
  detail: string;
}

/**
 * Single source of truth for customizing brand identity, city, contact details,
 * WhatsApp destination, and curated service pricing.
 */
export const STUDIO_CONFIG = {
  brandWordmark: 'AURELIA',
  brandName: 'AURELIA ATELIER',
  city: 'Lahore',
  neighborhood: 'Gulberg III',
  address: '14-B MM Alam Road, Gulberg III, Lahore',
  manifesto: 'Quiet architectural luxury in bespoke hair, luminous skin, and couture bridal artistry.',
  whatsappNumber: '923001234567',
  phoneDisplay: '+92 300 123 4567',
  phoneHref: 'tel:+923001234567',
  googleMapsUrl: 'https://maps.google.com/?q=MM+Alam+Road+Gulberg+III+Lahore',
  instagramUrl: 'https://instagram.com',
  currency: 'PKR',
  hoursPrimary: 'Tue–Sun: 11:00 AM – 9:00 PM',
  hoursSecondary: 'Monday: Private Bridal Appointments Only',
  hero: {
    headline: 'Refined Beauty. Timeless Bridal Artistry.',
    subheadline:
      'Bespoke hair, skin, and signature bridal experiences tailored for effortless elegance.',
    primaryCta: 'Reserve Your Chair',
    secondaryCta: 'Explore Signature Menu',
    image: '/src/assets/images/hero_bridal_editorial_1796385559303.jpg',
    imageAlt:
      'Serene luxury bride in ivory silk couture with antique gold jewelry inside an architectural stone atelier',
  },
  trustBar: [
    { value: '4.9★ Rated Studio', detail: 'Verified client reviews' },
    { value: '1,200+ Brides Styled', detail: 'Signature couture artistry' },
    { value: '24/7 Instant Booking', detail: 'Direct WhatsApp concierge' },
  ],
  bridalShowcase: {
    eyebrow: 'The Bridal Atelier',
    headline: 'An Unhurried Private Suite for Your Defining Day.',
    copy: 'Every bride is styled in a quiet, private suite by our Creative Director—uniting skin preparation, bespoke undertone mapping, sculpted hair, and heirloom veil draping.',
    ctaLabel: 'Book Private Bridal Trial',
    ctaServiceId: 'private-bridal-trial',
    image: '/src/assets/images/bridal_atelier_portrait_1796385559855.jpg',
    imageAlt:
      'High-fashion bridal portrait in dark architectural studio with sheer champagne silk veil and luminous skin',
    steps: [
      {
        index: '01.',
        title: 'Private Skin & Tone Mapping',
        detail: 'Four weeks prior, we calibrate skincare prep and bespoke pigment harmony.',
      },
      {
        index: '02.',
        title: 'Couture Silhouette Trial',
        detail: 'Full hair architecture and makeup rehearsal tailored to your ensemble and lighting.',
      },
      {
        index: '03.',
        title: 'Dedicated Wedding Day Suite',
        detail: 'Calm, private dressing with precision jewelry setting and seamless dupatta draping.',
      },
    ] as BridalStep[],
  },
  categories: [
    {
      id: 'signature-bridal',
      label: 'Signature Bridal',
      subtitle: 'Director-led couture artistry and private suite styling.',
    },
    {
      id: 'hair-color',
      label: 'Hair & Color',
      subtitle: 'Architectural precision cuts, glosses, and dimensional balayage.',
    },
    {
      id: 'skin-aesthetics',
      label: 'Skin & Aesthetics',
      subtitle: 'Clinical hydration rituals designed for luminous bare radiance.',
    },
    {
      id: 'party-glam',
      label: 'Party & Glam',
      subtitle: 'Effortless red-carpet complexion and evening hair sculpture.',
    },
  ] as ServiceCategory[],
  services: [
    // Signature Bridal
    {
      id: 'signature-barat-bridal',
      category: 'signature-bridal',
      title: 'Signature Barat Bridal',
      description: 'Couture complexion, sculptural hair, draping.',
      durationMins: 180,
      pricePKR: 125000,
    },
    {
      id: 'valima-editorial-bridal',
      category: 'signature-bridal',
      title: 'Valima Editorial Bridal',
      description: 'Soft luminous glow, refined chignon.',
      durationMins: 150,
      pricePKR: 95000,
    },
    {
      id: 'nikkah-quiet-luxury',
      category: 'signature-bridal',
      title: 'Nikkah Quiet Luxury',
      description: 'Dewy skin finish, veil setting.',
      durationMins: 120,
      pricePKR: 65000,
    },
    {
      id: 'private-bridal-trial',
      category: 'signature-bridal',
      title: 'Private Bridal Trial',
      description: 'Director consultation, full look rehearsal.',
      durationMins: 90,
      pricePKR: 45000,
    },
    // Hair & Color
    {
      id: 'architectural-cut-blowout',
      category: 'hair-color',
      title: 'Architectural Cut & Blowout',
      description: 'Precision framing, silk volume finish.',
      durationMins: 75,
      pricePKR: 12000,
    },
    {
      id: 'dimensional-atelier-balayage',
      category: 'hair-color',
      title: 'Dimensional Atelier Balayage',
      description: 'Hand-painted warmth, bond gloss ritual.',
      durationMins: 180,
      pricePKR: 42000,
    },
    {
      id: 'espresso-mirror-gloss',
      category: 'hair-color',
      title: 'Espresso Mirror Gloss',
      description: 'Tone refinement, high-shine botanical glaze.',
      durationMins: 60,
      pricePKR: 16500,
    },
    {
      id: 'keratin-silk-infusion',
      category: 'hair-color',
      title: 'Keratin Silk Infusion',
      description: 'Weightless frizz control, luminous movement.',
      durationMins: 150,
      pricePKR: 38000,
    },
    // Skin & Aesthetics
    {
      id: 'biologique-glass-skin-facial',
      category: 'skin-aesthetics',
      title: 'Glass-Skin Sculpting Facial',
      description: 'Lymphatic contour, deep cellular hydration.',
      durationMins: 90,
      pricePKR: 28000,
    },
    {
      id: 'oxygen-radiance-infusion',
      category: 'skin-aesthetics',
      title: 'Oxygen Radiance Infusion',
      description: 'Peptide misting, instant bridal luminosity.',
      durationMins: 60,
      pricePKR: 22000,
    },
    {
      id: 'hydraderm-botanical-peel',
      category: 'skin-aesthetics',
      title: 'HydraDerm Botanical Polish',
      description: 'Gentle resurfacing, barrier calm serum.',
      durationMins: 75,
      pricePKR: 24500,
    },
    {
      id: 'pre-event-led-lift',
      category: 'skin-aesthetics',
      title: 'Microcurrent & LED Lift',
      description: 'Non-invasive toning, refined jaw contour.',
      durationMins: 60,
      pricePKR: 19500,
    },
    // Party & Glam
    {
      id: 'senior-artist-evening-glam',
      category: 'party-glam',
      title: 'Senior Artist Evening Glam',
      description: 'Soft-focus editorial makeup, sleek styling.',
      durationMins: 90,
      pricePKR: 25000,
    },
    {
      id: 'director-red-carpet-glam',
      category: 'party-glam',
      title: 'Director Red-Carpet Glam',
      description: 'Bespoke couture finish, lashes included.',
      durationMins: 90,
      pricePKR: 35000,
    },
    {
      id: 'sculptural-waves-styling',
      category: 'party-glam',
      title: 'Sculptural Waves & Styling',
      description: 'Editorial movement, humidity-proof silk hold.',
      durationMins: 60,
      pricePKR: 9500,
    },
    {
      id: 'minimalist-day-makeup',
      category: 'party-glam',
      title: 'Minimalist Day Complexion',
      description: 'Second-skin tint, brushed editorial brows.',
      durationMins: 60,
      pricePKR: 18000,
    },
  ] as ServiceItem[],
  lookbook: [
    {
      id: 'look-hair',
      title: 'Dimensional Espresso Waves',
      category: 'Hair & Color',
      image: '/src/assets/images/lookbook_hair_sculpture_1796385560485.jpg',
      alt: 'Glossy brunette sculptural waves photographed against warm travertine stone',
      aspectClass: 'aspect-[3/4]',
      offsetClass: 'lg:mt-0',
    },
    {
      id: 'look-skin',
      title: 'Luminous Glass Skin Ritual',
      category: 'Skin & Aesthetics',
      image: '/src/assets/images/lookbook_skin_radiance_1796385561438.jpg',
      alt: 'Editorial close-up portrait showing radiant hydrated glass skin in soft daylight',
      aspectClass: 'aspect-[4/5]',
      offsetClass: 'lg:mt-12',
    },
    {
      id: 'look-bridal',
      title: 'Sculpted Chignon & Veil',
      category: 'Bridal Couture',
      image: '/src/assets/images/lookbook_bridal_draping_1796385562518.jpg',
      alt: 'Rear three-quarter bridal portrait showing sleek chignon, gold hair pin, and organza veil',
      aspectClass: 'aspect-[3/4]',
      offsetClass: 'lg:mt-4',
    },
    {
      id: 'look-evening',
      title: 'Smoked Bronze Evening Edit',
      category: 'Party & Glam',
      image: '/src/assets/images/lookbook_evening_glam_1796385562899.jpg',
      alt: 'Sophisticated evening makeup portrait inside a warm oak and travertine salon studio',
      aspectClass: 'aspect-[4/5]',
      offsetClass: 'lg:mt-16',
    },
  ] as LookbookItem[],
  timeSlots: [
    '11:00 AM',
    '12:30 PM',
    '2:00 PM',
    '4:00 PM',
    '6:00 PM',
    '7:30 PM',
  ],
} as const;
