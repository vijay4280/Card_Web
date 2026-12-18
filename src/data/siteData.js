import heroDecksImg from '../assets/hero-decks.jpg';
import workCorporateImg from '../assets/work-corporate.jpg';
import workHeritageImg from '../assets/work-heritage.jpg';
import workCreativeImg from '../assets/work-creative.jpg';
import workCinemaImg from '../assets/work-cinema.jpg';
import workFintechImg from '../assets/work-fintech.jpg';
import workTravelImg from '../assets/work-travel.jpg';

export const HERO_MEDIA = {
  src: heroDecksImg,
  alt: 'Illustrative studio showcase of custom-printed linen playing card decks and embossed rigid tuck boxes by A India Print House',
};

export const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Categories', to: '/categories' },
  { label: 'Featured Work', to: '/work' },
  { label: 'Contact', to: '/contact' },
];

export const ABOUT_HIGHLIGHTS = [
  {
    title: 'Multi-Generation Heritage',
    description:
      'Rooted in decades of Indian printmaking craftsmanship, pairing traditional press discipline with modern production workflows.',
  },
  {
    title: 'Custom Decks & Packaging',
    description:
      'From card backs and custom court illustrations to bespoke tuck boxes, sleeves, and rigid gift packaging.',
  },
  {
    title: 'Built for Brands & Creators',
    description:
      'Supporting corporate gifting, promotional campaigns, hospitality, travel souvenirs, and original tabletop card games.',
  },
  {
    title: 'New Delhi Manufacturing',
    description:
      'Produced from our printing facility in Mayapuri Industrial Area, New Delhi, serving organizations across India and beyond.',
  },
];

export const PRODUCTION_STEPS = [
  {
    step: '01',
    title: 'Concept & Category Fit',
    description:
      'Align on deck format, card count, and intended use—whether corporate gifting, retail keepsake, classroom flashcard, or game night.',
  },
  {
    step: '02',
    title: 'Artwork & Structural Dielines',
    description:
      'Prepare card faces, custom backs, and matching tuck box or rigid sleeve layouts for clean bleed and sharp alignment.',
  },
  {
    step: '03',
    title: 'Printing, Coating & Finishing',
    description:
      'Consistent ink reproduction, protective card coatings, and tactile smooth or linen-style finishes built for clean handling.',
  },
  {
    step: '04',
    title: 'Cutting, Assembly & Dispatch',
    description:
      'Precision die-cutting, rounded corners, collating, boxing, and packed bulk dispatch from our New Delhi facility.',
  },
];

export const PRODUCT_CATEGORIES = [
  {
    id: 'premium',
    name: 'Premium Playing Cards',
    suit: 'spade',
    tagline: 'Signature decks crafted for smooth handling and refined presentation.',
    description:
      'Designed for luxury gifting, collectors, and hospitality lounges with tactile finishes and custom-fitted tuck cases.',
    idealFor: 'Executive gifting, hospitality suites, collector editions',
    image: heroDecksImg,
    imageAlt: 'Illustrative showcase of premium custom playing cards and embossed tuck boxes',
    gallery: [
      {
        src: heroDecksImg,
        alt: 'Fanned linen-textured custom playing cards beside embossed matte black and burgundy boxes',
        caption: 'Linen-textured card stock & foil-accented rigid tuck boxes',
      },
      {
        src: workFintechImg,
        alt: 'Minimalist obsidian and gold collector playing card deck with rigid gift box',
        caption: 'Champagne-gold edge & sleeve presentation',
      },
      {
        src: workCinemaImg,
        alt: 'Dark velvet-matte collector playing card box with crimson geometric card backs',
        caption: 'Collector-grade dark matte packaging',
      },
    ],
    overview:
      'Our Premium Playing Cards line is built for brands, collectors, and hospitality properties seeking an elevated card-handling feel alongside bespoke box presentation.',
    customizations: [
      'Custom card back patterns and border treatments',
      'Standard or custom-illustrated court cards and aces',
      'Smooth or linen-textured surface finishes',
      'Tailored tuck boxes, rigid gift boxes, or outer sleeves',
    ],
    useCases: [
      'Luxury hospitality and private lounge amenities',
      'Milestone commemorative editions',
      'Boutique retail and collector releases',
    ],
  },
  {
    id: 'promotional',
    name: 'Promotional Decks',
    suit: 'diamond',
    tagline: 'Memorable brand touchpoints built for campaigns and launches.',
    description:
      'Turn everyday card games into lasting brand recall for events, trade shows, product launches, and marketing kits.',
    idealFor: 'Brand activations, trade expos, product launch kits',
    image: workCorporateImg,
    imageAlt: 'Illustrative promotional playing card deck mockup with custom rigid box',
    gallery: [
      {
        src: workCorporateImg,
        alt: 'Red and obsidian promotional playing cards fanned beside a custom tuck box',
        caption: 'Brand-matched geometric card backs & rigid tuck box',
      },
      {
        src: workCinemaImg,
        alt: 'Premiere event promotional playing card deck in dark collector packaging',
        caption: 'Event & campaign premiere deck styling',
      },
      {
        src: workCreativeImg,
        alt: 'Vibrant studio promotional card deck with clean modern packaging',
        caption: 'Modern full-bleed color promotional edition',
      },
    ],
    overview:
      'Promotional Decks transform high-engagement tabletop play into a tactile brand keepsake—putting your logo, campaign visual language, and messaging directly in recipients’ hands.',
    customizations: [
      'Brand-matched card backs and campaign colorways',
      'Custom joker or promotional insert cards',
      'Coordinated tuck boxes ready for event distribution',
      'Scalable production for regional or national campaigns',
    ],
    useCases: [
      'Product launches and press kits',
      'Trade shows, expos, and festival activations',
      'Consumer giveaway and loyalty promotions',
    ],
  },
  {
    id: 'corporate',
    name: 'Corporate & Branded',
    suit: 'club',
    tagline: 'Cohesive identity across every card face, back, and box.',
    description:
      'Tailored corporate gifting and employee welcome kits featuring brand colors, custom emblems, and bespoke box sleeves.',
    idealFor: 'Client hampers, milestone gifts, onboarding kits',
    image: workFintechImg,
    imageAlt: 'Illustrative minimalist corporate gift playing card deck mockup',
    gallery: [
      {
        src: workFintechImg,
        alt: 'Obsidian and champagne-gold corporate gift playing card deck',
        caption: 'Executive corporate gifting deck & rigid box',
      },
      {
        src: workCreativeImg,
        alt: 'Minimalist studio-branded corporate deck and packaging',
        caption: 'Team welcome kit & studio workshop deck',
      },
      {
        src: heroDecksImg,
        alt: 'Bespoke corporate playing card decks with embossed detailing',
        caption: 'Embossed crest & signature gift packaging',
      },
    ],
    overview:
      'Designed for corporate gifting, partner appreciation, and internal culture kits, Corporate & Branded decks carry your visual identity seamlessly from outer packaging to the final card.',
    customizations: [
      'Cohesive corporate branding across box and deck',
      'Custom typography, icons, or team-themed court cards',
      'Clean matte, satin, or foil-inspired box styling',
      'Individual shrink-wrapping or multi-deck gift sets',
    ],
    useCases: [
      'Festive and year-end client gifting hampers',
      'Employee onboarding and offsite welcome kits',
      'Leadership summits and partner conferences',
    ],
  },
  {
    id: 'educational',
    name: 'Educational & Flash Cards',
    suit: 'heart',
    tagline: 'Clear, durable learning decks for classrooms and training.',
    description:
      'Readable typography, rounded corners, and sturdy card stock suited for schools, language decks, and interactive learning.',
    idealFor: 'Schools, workshops, study decks, team training',
    image: workCreativeImg,
    imageAlt: 'Illustrative creative educational flashcard deck and box mockup',
    gallery: [
      {
        src: workCreativeImg,
        alt: 'Illustrated educational deck cards and sturdy storage box on studio desk',
        caption: 'Color-coded learning cards & durable tuck box',
      },
      {
        src: workTravelImg,
        alt: 'Colorful illustrated flashcard-style deck with themed card backs',
        caption: 'High-contrast graphic layouts for visual recall',
      },
      {
        src: workCorporateImg,
        alt: 'Structured custom card deck arranged neatly beside rigid storage case',
        caption: 'Repeated classroom & workshop handling durability',
      },
    ],
    overview:
      'Educational & Flash Cards are produced with clarity and repeated classroom handling in mind—supporting structured curricula, visual memory aids, and interactive workshop decks.',
    customizations: [
      'Custom deck sizes and variable card counts',
      'High-contrast typography and clear double-sided layouts',
      'Rounded corners for comfortable everyday handling',
      'Sturdy storage boxes and instruction or index cards',
    ],
    useCases: [
      'Phonics, vocabulary, and STEM study decks',
      'Corporate workshops and design-thinking prompts',
      'Activity packs for schools and learning publishers',
    ],
  },
  {
    id: 'souvenir',
    name: 'Souvenir & Collector Decks',
    suit: 'diamond',
    tagline: 'Story-driven keepsakes for destinations, museums, and retail.',
    description:
      'Illustrated decks celebrating landmarks, heritage motifs, and travel culture for curated merchandise shelves.',
    idealFor: 'Tourism retail, museums, cultural merchandise',
    image: workTravelImg,
    imageAlt: 'Illustrative travel and heritage souvenir playing card deck mockup',
    gallery: [
      {
        src: workTravelImg,
        alt: 'Vibrant travel-themed souvenir playing cards and illustrated box',
        caption: 'Destination & travel-inspired collector packaging',
      },
      {
        src: workHeritageImg,
        alt: 'Olive and gold filigree heritage collector playing card deck',
        caption: 'Heritage museum & keepsake edition finish',
      },
      {
        src: heroDecksImg,
        alt: 'Custom souvenir playing card decks arranged on dark slate craft surface',
        caption: 'Retail-ready boxed presentation',
      },
    ],
    overview:
      'Souvenir & Collector Decks turn iconic cities, heritage architecture, and cultural stories into compact, giftable keepsakes suited for museum shops, travel brands, and curated retail.',
    customizations: [
      '54-card illustrated faces celebrating regional themes',
      'Heritage, botanical, or travel-stamp card backs',
      'Retail-ready tuck boxes and keepsake sleeves',
      'Bespoke storytelling inserts or collector numbering',
    ],
    useCases: [
      'Museum, gallery, and cultural institution stores',
      'Destination, airline, and travel retail merchandise',
      'Regional heritage and festival gift collections',
    ],
  },
  {
    id: 'poker',
    name: 'Card Games & Poker Cards',
    suit: 'spade',
    tagline: 'Consistent cut, clean snap, and table-ready durability.',
    description:
      'Standard poker decks and custom tabletop card games engineered for frequent shuffling and crisp readability.',
    idealFor: 'Tabletop creators, card clubs, custom game publishers',
    image: workHeritageImg,
    imageAlt: 'Illustrative heritage collector and poker playing card deck mockup',
    gallery: [
      {
        src: workHeritageImg,
        alt: 'Classic court and ace faces fanned beside custom-printed game box',
        caption: 'Crisp court faces, indices & classic deck handling',
      },
      {
        src: heroDecksImg,
        alt: 'Fanned poker-format playing cards with custom backs and tuck boxes',
        caption: 'Uniform cut & clean fan performance',
      },
      {
        src: workCinemaImg,
        alt: 'Dark tabletop card game deck with metallic red geometric card backs',
        caption: 'Custom tabletop & card game box editions',
      },
    ],
    overview:
      'Whether producing classic poker-format decks or original tabletop card games with bespoke mechanics, we focus on uniform card cutting, readable indices, and dependable shuffling performance.',
    customizations: [
      'Poker-format or custom tabletop card dimensions',
      'Smooth protective coatings for frequent table play',
      'Custom rulebooks, scorecards, and divider inserts',
      'Fitted tuck boxes or rigid two-piece game boxes',
    ],
    useCases: [
      'Independent tabletop and strategy card games',
      'Card clubs, tournaments, and hospitality gaming',
      'Family party games and custom-rule decks',
    ],
  },
];

export const FEATURED_WORK = [
  {
    id: 'youtube',
    brand: 'YouTube',
    title: 'Creator & Community Deck',
    category: 'Promotional',
    summary:
      'Custom-branded promotional deck pairing bold crimson-and-obsidian card backs with matching rigid tuck packaging.',
    image: workCorporateImg,
    alt: 'Illustrative promotional custom playing card deck mockup inspired by YouTube creator branding',
  },
  {
    id: 'royal-enfield',
    brand: 'Royal Enfield',
    title: 'Heritage Collector Edition',
    category: 'Souvenir & Collector',
    summary:
      'Vintage-inspired collector deck featuring olive-and-brass styling, ornate filigree backs, and foil-accented box design.',
    image: workHeritageImg,
    alt: 'Illustrative heritage collector playing card deck mockup inspired by Royal Enfield',
  },
  {
    id: 'adobe',
    brand: 'Adobe',
    title: 'Creative Studio Edition',
    category: 'Corporate & Branded',
    summary:
      'Geometric studio deck designed for creative workshops and team gifting with clean minimalist color blocking.',
    image: workCreativeImg,
    alt: 'Illustrative creative studio custom card deck mockup inspired by Adobe',
  },
  {
    id: 'netflix',
    brand: 'Netflix',
    title: 'Premiere & Entertainment Deck',
    category: 'Promotional',
    summary:
      'Velvet-matte dark collector box and custom metallic-accented cards crafted for entertainment events and watch kits.',
    image: workCinemaImg,
    alt: 'Illustrative dark cinema collector playing card deck mockup inspired by Netflix',
  },
  {
    id: 'cred',
    brand: 'CRED',
    title: 'Minimalist Member Gift Deck',
    category: 'Corporate & Branded',
    summary:
      'Architectural obsidian and champagne-gold deck crafted for curated reward drops and executive gifting.',
    image: workFintechImg,
    alt: 'Illustrative minimalist obsidian and gold playing card deck mockup inspired by CRED',
  },
  {
    id: 'makemytrip',
    brand: 'MakeMyTrip',
    title: 'Travel & Destination Deck',
    category: 'Souvenir & Collector',
    summary:
      'Vibrant travel-stamp patterned playing cards and keepsake box tailored for brand campaigns and traveler giveaways.',
    image: workTravelImg,
    alt: 'Illustrative travel-themed souvenir playing card deck mockup inspired by MakeMyTrip',
  },
];

export const WORK_FILTERS = [
  'All',
  'Corporate & Branded',
  'Promotional',
  'Souvenir & Collector',
];

export const WHY_CHOOSE_US = [
  {
    id: 'print-quality',
    title: 'Vibrant, Crisp Print Quality',
    description:
      'Sharp registration, rich ink density, and consistent color reproduction across every card in a deck—from subtle gradients to bold brand palettes.',
  },
  {
    id: 'custom-packaging',
    title: 'Custom Designs & Packaging',
    description:
      'Tailor card backs, court faces, instruction inserts, tuck boxes, and outer gift sleeves to fit your brand identity or game concept.',
  },
  {
    id: 'quality-materials',
    title: 'Quality Materials & Finishes',
    description:
      'Carefully selected card stocks, protective coatings, and smooth or linen-style finishes built for clean shuffling and lasting feel.',
  },
  {
    id: 'bulk-capability',
    title: 'Bulk-Order Capability',
    description:
      'Structured production planning for corporate campaigns, retail launches, educational runs, and large-scale promotional distributions.',
  },
];

export const CONTACT_DETAILS = {
  company: 'A India Print House',
  address: 'A-10/2, Mayapuri Industrial Area, Phase 1, New Delhi – 110064, India',
  hours: 'Monday – Saturday, 10:00 AM – 7:00 PM',
  email: 'marketingaiph7@gmail.com',
  phones: ['+91-9810614016', '+91-9711145467'],
};
