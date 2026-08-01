import { Product, CategoryItem } from '../types';
import heroImg from '../assets/images/aura_hero_luxury_1785330959517.jpg';
import productImg from '../assets/images/aura_wellness_product_1785330974165.jpg';
import oilImg from '../assets/images/aura_botanical_oil_1785330989667.jpg';
import dildoObsidianImg from '../assets/images/aura_dildo_obsidian_1785389535797.jpg';
import dildoGlassImg from '../assets/images/aura_glass_dildo_1785389551229.jpg';
import dildoErgonomicImg from '../assets/images/aura_ergonomic_dildo_1785389573857.jpg';
import maleStrokerImg from '../assets/images/regenerated_image_1785392683297.webp';

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'couples',
    title: 'Couples Intimacy',
    subtitle: 'Designed for synchronized dual pleasure and intimacy',
    itemCount: 14,
    image: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&q=80&w=800',
    badge: 'Popular'
  },
  {
    id: 'personal-wellness',
    title: 'Personal Wellness',
    subtitle: 'Sculptural wands, ergonomic contours & internal massagers',
    itemCount: 25,
    image: dildoObsidianImg,
    badge: 'Award Winner'
  },
  {
    id: 'massage',
    title: 'Botanicals & Oils',
    subtitle: '100% organic wellness, warming oils & velvet lubricants',
    itemCount: 18,
    image: oilImg,
  },
  {
    id: 'accessories',
    title: 'Silk & Essentials',
    subtitle: 'Pure mulberry silk blindfolds, storage capsules & care',
    itemCount: 12,
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 'collections',
    title: 'Obsidian Reserve',
    subtitle: 'Our ultra-premium 24k gold accented flagship collection',
    itemCount: 8,
    image: heroImg,
    badge: 'Limited Edition'
  },
  {
    id: 'gift-sets',
    title: 'Luxury Gift Sets',
    subtitle: 'Curated intimacy rituals presented in magnetic stealth boxes',
    itemCount: 10,
    image: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&q=80&w=800',
    badge: 'Save 20%'
  },
  {
    id: 'male-wellness',
    title: 'Male Strokers & Massagers',
    subtitle: 'App-controlled thrusting strokers, 360° thermal heating & vacuum stimulation',
    itemCount: 15,
    image: maleStrokerImg,
    badge: 'Hot Deal $29.99'
  }
];

export const PRODUCTS: Product[] = [
  {
    id: 'aura-12inch-dual-density-huge-silicone-dildo',
    name: '12 Inch Dual Density Huge Silicone Dildo, 2.86" Diameter Thick Girthy Dildo with Suction Base',
    subtitle: '3.44 lbs Heavyweight Dual-Density Flesh Silicone with Ultra-Strong Hands-Free Suction Base',
    category: 'personal-wellness',
    categoryLabel: 'Silicone Dildos',
    price: 35.45,
    originalPrice: 79.99,
    rating: 4.99,
    reviewCount: 312,
    isBestSeller: true,
    isNewArrival: true,
    image: dildoErgonomicImg,
    secondaryImage: dildoObsidianImg,
    gallery: [
      dildoErgonomicImg,
      dildoObsidianImg,
      dildoGlassImg
    ],
    description: '12 Inch Dual Density Huge Silicone Dildo, 2.86" Diameter Thick Girthy Dildo with Suction Base. Crafted with a soft realistic outer skin and firm inner core for 100% lifelike flexibility.',
    longDescription: 'Experience maximum fullness with the 12 Inch Dual Density Huge Silicone Dildo. Weighing an incredible 3.44 lbs, this premium girthy massager features a 2.86" shaft diameter (9.5" circumference) and dual-layer density construction: ultra-soft squeezable outer flesh paired with a firm supportive inner spine. Equipped with a heavy-duty 5.5" suction cup base for secure hands-free mounting on any flat surface or harness compatibility. Ships discreetly from US Warehouse with 1-3 days express delivery.',
    features: [
      'Full 12 Inch Total Length with 9 Inch Insertable Shaft & 2.86" Diameter (9.5" Circumference)',
      '3.44 LBS Solid Heavyweight Dual-Density Body-Safe Medical Grade Silicone',
      'Dual-Layer Technology: Ultra-Soft Realistic Outer Flesh + Firm Supportive Core',
      'Extra Strong 5.5" Heavy-Duty Suction Base for Hands-Free Mounting & Harness Compatibility',
      'Realistic Veinement & Anatomical Contours for Deep Stimulation',
      '100% Waterproof & Non-Porous Body-Safe Silicone (Hypoallergenic & Odorless)',
      'US Warehouse Fast 1-3 Days Discreet Express Delivery'
    ],
    specs: {
      material: '100% Platinum Dual-Density Body-Safe Medical Silicone',
      noiseLevel: '100% Silent Non-Electric Manual',
      batteryLife: 'N/A (Non-Electric Manual)',
      waterproof: '100% Submersible Waterproof',
      modes: 'Manual Control / Harness Compatible',
      dimensions: '12" Length x 2.86" Shaft Diameter x 9.5" Shaft Circumference',
      charging: 'No Charging Required',
      warranty: 'Lifetime Quality Guarantee & 100% Stealth Packaging'
    },
    colors: [
      { name: 'Realistic Flesh Pink', hex: '#E8AD9B' },
      { name: 'Velvet Midnight Black', hex: '#1C1917' }
    ],
    vibrationPatterns: ['Dual-Density Flesh Touch', 'Hands-Free Suction Base', 'Harness Compatible'],
    stockCount: 42,
    tags: ['12 Inch Dildo', 'Dual Density', '2.86 Inch Diameter', 'Thick Girthy', 'Suction Base', 'US Warehouse', 'Best Seller', '$35.45 Special']
  },
  {
    id: 'aura-male-massager-thrusting-stroker-360',
    name: 'Male Massager Toys for Men Thrusting Male Stroker with 360 Heating 5Speed Smooth',
    subtitle: 'App-Controlled Smart Thrusting Stroker with 360° Thermal Heating & 9 Vacuum Modes',
    category: 'male-wellness',
    categoryLabel: 'Male Stroker Toys',
    price: 29.99,
    originalPrice: 69.99,
    rating: 4.98,
    reviewCount: 428,
    isBestSeller: true,
    isNewArrival: true,
    image: maleStrokerImg,
    secondaryImage: dildoObsidianImg,
    gallery: [
      maleStrokerImg,
      dildoObsidianImg,
      dildoErgonomicImg
    ],
    description: 'Male Massager Toys for Men Thrusting Male Stroker with 360 Heating 5Speed Smooth. Features 360° constant intelligent warming, 5 automatic thrusting speeds, 9 stormy vacuum sucking modes, and interactive app sync.',
    longDescription: 'Engineered for ultimate male intimacy and stamina training. The AURA 360° Smart Thrusting Stroker features a 360° constant thermal heating element that warms the inner chamber to realistic 104°F (40°C) body heat. Equipped with 5 automatic thrusting speeds, 9 stormy vacuum suction levels, and 9 vibration patterns. Made from squeezable realistic ultra-thick TPE (+35% extended thickness) with 3 interchangeable sleeve textures (Oral Lips, Tight Contour & Ribbed Spiral). Features smart Bluetooth app control for interactive gaming, DIY custom rhythm creation, and video/sound synchronization.',
    features: [
      '360° Constant Intelligent Heating Element (Warms to 104°F / 40°C in seconds)',
      '5 Automatic Thrusting Speeds & 9 Stormy Vacuum Sucking Modes',
      '9 High-Frequency Vibration Motors for climax control & stamina training',
      'Smart Bluetooth App Control (Gaming, DIY Rhythms, Video Sync & Sound React)',
      'Ultra-Thick Squeezable Realistic TPE (+35% extended thickness)',
      'Buy 1 Get 3 Free: Includes 3 interchangeable sleeve textures (Oral, Tight, Ribbed)',
      'Digital LED Display Screen & Ambient Light Show',
      '100% IPX7 Waterproof & Rapid Magnetic USB Charging'
    ],
    specs: {
      material: 'Ultra-Soft Squeezable Realistic TPE & Matte ABS Shell',
      noiseLevel: '< 38 dB Silent Acoustics',
      batteryLife: '2.5 Hours Continuous Play (2000mAh Battery)',
      waterproof: '100% IPX7 Submersible Waterproof',
      modes: '5 Thrusting Speeds + 9 Vacuum Modes + 9 Vibration Patterns',
      dimensions: '210mm x 85mm x 85mm',
      charging: 'Magnetic Rapid USB Charging',
      warranty: '2-Year Unlimited Replacement & 100% Stealth Packaging'
    },
    colors: [
      { name: 'Stealth Black & RGB Light', hex: '#121214' },
      { name: 'Cyber Amethyst', hex: '#4C1D95' }
    ],
    vibrationPatterns: ['5-Speed Thrusting', '9-Level Vacuum Storm', '360° Warm Wave', 'Climax Control'],
    stockCount: 35,
    tags: ['Male Stroker', '360 Heating', '5Speed Smooth', 'App Controlled', 'Thrusting Stroker', 'Vacuum Sucking', 'Best Seller', '$29.99 Special']
  },
  {
    id: 'aura-arc-luxury',
    name: 'AURA Arc Reserve',
    subtitle: 'Precision Dual-Stimulation Ergonomic Wand',
    category: 'personal-wellness',
    categoryLabel: 'Personal Wellness',
    price: 189,
    originalPrice: 220,
    rating: 4.9,
    reviewCount: 342,
    isBestSeller: true,
    isNewArrival: false,
    image: productImg,
    secondaryImage: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=800',
    gallery: [
      productImg,
      heroImg,
      'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=800'
    ],
    description: 'An architectural triumph in personal wellness. Crafted from silk-touch medical grade silicone and champagne gold brass trim, the Arc Reserve delivers ultra-deep SonicPulse™ vibrations at under 32 decibels.',
    longDescription: 'Engineered in Stockholm and refined for ultimate ergonomic harmony, AURA Arc Reserve offers dual independent vibration motors. One end provides deep resonant waves for broad body tension relief, while the contoured precision tip focuses targeted gentle pulses. Wrapped in velvety 100% hypoallergenic silicone with seamless waterproof IPX7 construction.',
    features: [
      'Dual whisper-quiet SonicPulse™ motors (< 32dB)',
      '12 tailored rhythm profiles & 5 intensity levels',
      '100% IPX7 Waterproof (submersible up to 1 meter for 30 min)',
      'Medical-grade body-safe silicone with antimicrobial coating',
      'Magnetic USB-C fast charging with LED battery ring',
      'Travel lock mode & discreet travel pouch included'
    ],
    specs: {
      material: 'Silky Medical Grade Silicone & Satin Gold Alloy',
      noiseLevel: '< 32 dB (Ultra Silent)',
      batteryLife: 'Up to 2.5 Hours Continuous Playtime',
      waterproof: 'IPX7 Submersible 100% Waterproof',
      modes: '12 Vibration Modes + 5 Dynamic Speeds',
      dimensions: '198mm x 42mm x 35mm',
      charging: 'Magnetic Rapid USB-C (90 min full charge)',
      warranty: '2-Year Unlimited Replacement Guarantee'
    },
    colors: [
      { name: 'Obsidian Black', hex: '#121214' },
      { name: 'Midnight Amethyst', hex: '#4C1D95' },
      { name: 'Champagne Cream', hex: '#F3E8FF' }
    ],
    vibrationPatterns: ['Gentle Wave', 'Deep Pulse', 'Resonant Tide', 'Escalating Resonance', 'Sonic Pulse'],
    stockCount: 14,
    tags: ['Best Seller', 'WhisperQuiet', 'Waterproof', 'Dual Motor', 'SonicPulse']
  },
  {
    id: 'aura-duo-couples',
    name: 'AURA Symphony Duo',
    subtitle: 'Synchronized Hands-Free Couples Massager',
    category: 'couples',
    categoryLabel: 'Couples Intimacy',
    price: 215,
    originalPrice: 250,
    rating: 4.95,
    reviewCount: 218,
    isBestSeller: true,
    isNewArrival: true,
    image: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&q=80&w=800',
    secondaryImage: heroImg,
    gallery: [
      'https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&q=80&w=800',
      heroImg,
      productImg
    ],
    description: 'Designed for intimate connection. Flexible ergonomic design fits comfortably during lovemaking, enhancing shared sensations through app-controlled resonance.',
    longDescription: 'The Symphony Duo is shaped to adapt effortlessly to any body topology. Engineered with dual micro-motors that transmit rhythmic pulses to both partners simultaneously. Features discreet bluetooth connectivity allowing long-distance control or seamless touch control.',
    features: [
      'Ergonomic flexible shape for effortless couples positioning',
      'Dual synchronized micro-vibration engines',
      'Optional long-distance companion app integration',
      'IPX7 100% Waterproof seal',
      'Smooth velvet-touch body-safe silicone',
      'Discreet charging case with built-in powerbank'
    ],
    specs: {
      material: 'Platinum-Cured Medical Silicone',
      noiseLevel: '< 34 dB',
      batteryLife: 'Up to 2 Hours (3 full recharges in travel case)',
      waterproof: 'IPX7 Waterproof',
      modes: '10 Pre-programmed + Custom Rhythm Creator',
      dimensions: '82mm x 45mm x 28mm',
      charging: 'Wireless Magnetic Power Case',
      warranty: '2-Year Luxury Warranty'
    },
    colors: [
      { name: 'Deep Violet', hex: '#581C87' },
      { name: 'Charcoal Silk', hex: '#1F2937' }
    ],
    vibrationPatterns: ['Synchronized Heartbeat', 'Ocean Wave', 'Velvet Pulse', 'Climax Crest'],
    stockCount: 8,
    tags: ['Couples', 'App Connected', 'Discreet', 'Wireless Case']
  },
  {
    id: 'aura-botanical-elixir',
    name: 'Velvet Nectar Organic Serum',
    subtitle: '100% Natural Organic Intimacy Oil with Hyaluronic Acid',
    category: 'massage',
    categoryLabel: 'Botanicals & Oils',
    price: 48,
    originalPrice: 58,
    rating: 4.88,
    reviewCount: 512,
    isBestSeller: true,
    isNewArrival: false,
    image: oilImg,
    secondaryImage: 'https://images.unsplash.com/photo-1608248597263-00079e964474?auto=format&fit=crop&q=80&w=800',
    gallery: [
      oilImg,
      'https://images.unsplash.com/photo-1608248597263-00079e964474?auto=format&fit=crop&q=80&w=800'
    ],
    description: 'An ultra-hydrating, silk-glide botanical elixir infused with organic aloe, chamomile, vanilla blossom, and plant hyaluronic acid for pure skin comfort.',
    longDescription: 'Formulated in France without parabens, silicones, artificial fragrances, or petrochemicals. pH-balanced specifically for delicate intimate skin. Provides long-lasting silky lubrication that leaves skin supple, hydrated, and refreshed without sticky residue.',
    features: [
      '100% Organic & pH-Balanced (pH 4.2)',
      'Infused with Hyaluronic Acid, Aloe Vera & Chamomile',
      'Toy-safe & latex-compatible (water-based formulation)',
      'No glycerin, no parabens, no synthetic fragrance',
      'Frosted UV-protective glass bottle with gold pump'
    ],
    specs: {
      material: '100% Organic Botanical Water-Based Formula',
      noiseLevel: 'N/A',
      batteryLife: '100ml / 3.4 fl. oz (approx 120 applications)',
      waterproof: 'Easy water rinse-off',
      modes: 'N/A',
      dimensions: 'Glass Pump Bottle (100ml)',
      charging: 'N/A',
      warranty: '100% Satisfaction Guarantee'
    },
    colors: [
      { name: 'Amber Gold Glass', hex: '#D4AF37' }
    ],
    stockCount: 45,
    tags: ['Organic', 'pH Balanced', 'Water-Based', 'Hyaluronic Acid']
  },
  {
    id: 'aura-silk-blindfold-set',
    name: 'Sensory Mulberry Silk Mask & Cuffs',
    subtitle: '100% Grade 6A Pure Mulberry Silk Ritual Set',
    category: 'accessories',
    categoryLabel: 'Silk & Essentials',
    price: 75,
    originalPrice: 95,
    rating: 4.92,
    reviewCount: 164,
    isBestSeller: false,
    isNewArrival: true,
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800',
    secondaryImage: 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&q=80&w=800',
    gallery: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800'
    ],
    description: 'Elevate touch sensitivity with zero visual distraction. Crafted from 22-momme pure mulberry silk filled with soft silk floss for comfortable sensory play.',
    longDescription: 'Sensory deprivation heightens skin awareness and builds anticipation. Our ritual set includes a weighted silk eye mask with adjustable elastic band, plus gentle soft-padded silk wrist ties with magnetic quick-release clasps for ultimate safety and luxury.',
    features: [
      '22-Momme 100% Grade 6A Mulberry Silk',
      'Hypoallergenic & skin-soothing texture',
      'Magnetic safety quick-release clasps on wrist ties',
      'Weighted eye mask for total light blockage',
      'Includes satin travel storage pouch'
    ],
    specs: {
      material: '100% Pure Mulberry Silk & Magnetic Clasps',
      noiseLevel: 'Silent',
      batteryLife: 'Lifetime Durability',
      waterproof: 'Hand wash cold water only',
      modes: 'N/A',
      dimensions: 'Eye Mask: 21cm x 10cm',
      charging: 'N/A',
      warranty: '1-Year Quality Guarantee'
    },
    colors: [
      { name: 'Obsidian Black', hex: '#000000' },
      { name: 'Pearl Gold', hex: '#E5C158' }
    ],
    stockCount: 20,
    tags: ['Mulberry Silk', 'Sensory Play', 'Hypoallergenic']
  },
  {
    id: 'aura-obsidian-sculpt',
    name: 'Obsidian Sculpt 24K Edition',
    subtitle: 'Precision Target Massager with 24K Gold Accent',
    category: 'collections',
    categoryLabel: 'Obsidian Reserve',
    price: 260,
    originalPrice: 310,
    rating: 5.0,
    reviewCount: 89,
    isBestSeller: false,
    isNewArrival: true,
    image: heroImg,
    secondaryImage: productImg,
    gallery: [
      heroImg,
      productImg,
      oilImg
    ],
    description: 'Our crown jewel. A masterpiece of Scandinavian minimalist design featuring electroplated 24-karat gold finish accents and ultra-dense ceramic-core vibration technology.',
    longDescription: 'The Obsidian Sculpt 24K Edition was designed for connoisseurs of fine design and intimate luxury. It houses a state-of-the-art brushless micro-motor that generates deep acoustic resonance rather than high-pitched buzzing. Completely sealed in seamless matte black silicone.',
    features: [
      '24K Gold electroplated accents & weighted core',
      'Acoustic Resonance Engine (<28dB ultra-quiet operation)',
      '15 Custom wave frequencies',
      'Smart temperature warming sensor (heats to natural body 37°C)',
      'Haptic touch control ring with subtle LED feedback',
      '2-Year white-glove warranty'
    ],
    specs: {
      material: '24K Gold Trim & Medical Grade Silicone',
      noiseLevel: '< 28 dB (Whisper Stealth)',
      batteryLife: '3 Hours Playtime',
      waterproof: 'IPX7 100% Submersible',
      modes: '15 Frequency Patterns',
      dimensions: '185mm x 38mm x 32mm',
      charging: 'Magnetic Desktop Gold Docking Station',
      warranty: '2-Year Unlimited Replacement'
    },
    colors: [
      { name: 'Obsidian Gold', hex: '#121214' }
    ],
    vibrationPatterns: ['Warm Resonance', 'Acoustic Ripple', 'Gold Tide', 'Continuous Deep Wave'],
    stockCount: 5,
    tags: ['24K Gold', 'Body Warming 37°C', 'Luxury Edition', 'Ultra Quiet']
  },
  {
    id: 'aura-couples-gift-box',
    name: 'The Endless Intimacy Set',
    subtitle: 'Curated Couples Luxury Gift Box with Stealth Packaging',
    category: 'gift-sets',
    categoryLabel: 'Luxury Gift Sets',
    price: 295,
    originalPrice: 360,
    rating: 4.97,
    reviewCount: 142,
    isBestSeller: true,
    isNewArrival: false,
    image: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&q=80&w=800',
    secondaryImage: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&q=80&w=800',
    gallery: [
      'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&q=80&w=800',
      heroImg,
      oilImg
    ],
    description: 'The ultimate intimacy ritual collection. Includes Symphony Duo Massager, Velvet Nectar Botanical Elixir, Silk Blindfold, and Organic Antibacterial Cleansing Spray in a stealth magnetic box.',
    longDescription: 'Curated to ignite connection and heighten sensory perception. Presented in a matte black magnetic keepsake box with zero external product marking. Includes everything needed for a luxurious evening of shared wellness.',
    features: [
      'Includes AURA Symphony Duo Hands-Free Massager',
      'Includes Velvet Nectar Organic Intimacy Serum (100ml)',
      'Includes 100% Pure Mulberry Silk Blindfold',
      'Includes Antimicrobial Botanical Toy Cleaner (60ml)',
      'Encased in discreet magnetic presentation box'
    ],
    specs: {
      material: 'Various High-End Luxury Materials',
      noiseLevel: 'Whisper Quiet Massager (<34dB)',
      batteryLife: 'Multi-device included',
      waterproof: 'Fully Waterproof Devices',
      modes: '10+ Modes',
      dimensions: 'Box: 30cm x 24cm x 10cm',
      charging: 'Magnetic USB-C Cable Included',
      warranty: '2-Year Guarantee on all electronic items'
    },
    colors: [
      { name: 'Matte Stealth Black', hex: '#0B0B0D' }
    ],
    stockCount: 12,
    tags: ['Gift Set', 'Save $65', 'Couples', 'Stealth Box']
  },
  {
    id: 'aura-sculpted-obsidian-dildo',
    name: 'AURA Sculpted Obsidian Wand',
    subtitle: 'Ergonomic Velvet Silicone G-Spot & Internal Dildo Massager',
    category: 'personal-wellness',
    categoryLabel: 'Personal Wellness',
    price: 165,
    originalPrice: 195,
    rating: 4.96,
    reviewCount: 284,
    isBestSeller: true,
    isNewArrival: true,
    image: dildoObsidianImg,
    secondaryImage: dildoErgonomicImg,
    gallery: [
      dildoObsidianImg,
      dildoErgonomicImg,
      heroImg
    ],
    description: 'Sculpted with organic contours and a satin 24k gold accent ring. Engineered for precise internal targeting and effortless ergonomic comfort.',
    longDescription: 'Crafted from 100% medical grade platinum-cured silicone with a velvety matte touch. Designed in Sweden with a weighted ceramic core that delivers deep, satisfying acoustic resonance vibrations without high-pitched buzzing. Seamless 100% IPX7 waterproof body.',
    features: [
      'Ergonomic anatomical curve with targeted precision tip',
      'Ultra-quiet deep SonicPulse™ motor (< 30dB)',
      '12 rhythmic vibration modes & 6 intensity levels',
      '100% IPX7 Submersible Waterproof',
      'Antimicrobial silk-touch medical silicone',
      'Magnetic USB-C fast charging dock'
    ],
    specs: {
      material: 'Medical-Grade Platinum Silicone & 24K Gold Alloy',
      noiseLevel: '< 30 dB (Stealth Silent)',
      batteryLife: 'Up to 3 Hours Playtime',
      waterproof: 'IPX7 Submersible 100% Waterproof',
      modes: '12 Dynamic Rhythm Modes + 6 Speeds',
      dimensions: '190mm x 34mm x 32mm',
      charging: 'Magnetic Rapid USB-C (90 min full charge)',
      warranty: '2-Year Unlimited Replacement Guarantee'
    },
    colors: [
      { name: 'Obsidian Black', hex: '#121214' },
      { name: 'Midnight Amethyst', hex: '#4C1D95' },
      { name: 'Satin Gold', hex: '#D4AF37' }
    ],
    vibrationPatterns: ['Gentle Wave', 'Deep Internal Pulse', 'Harmonic Resonance', 'Climax Tide'],
    stockCount: 18,
    tags: ['Best Seller', 'Ergonomic Dildo', 'WhisperQuiet', '24K Gold', 'Waterproof']
  },
  {
    id: 'aura-pure-crystal-glass',
    name: 'AURA Pure Crystal Borosilicate',
    subtitle: 'Handblown Temperature-Responsive Glass Sculpture',
    category: 'collections',
    categoryLabel: 'Obsidian Reserve',
    price: 140,
    originalPrice: 175,
    rating: 4.94,
    reviewCount: 156,
    isBestSeller: false,
    isNewArrival: true,
    image: dildoGlassImg,
    secondaryImage: dildoObsidianImg,
    gallery: [
      dildoGlassImg,
      dildoObsidianImg,
      dildoErgonomicImg
    ],
    description: 'An exquisite work of body-safe art. Handcrafted from ultra-durable borosilicate glass that retains warm or cool temperatures for dual sensation play.',
    longDescription: 'Each piece is uniquely hand-sculpted by master glass artisans. Completely non-porous, hypoallergenic, and compatible with all lubricants (oil, silicone, water-based). Warm in warm water for soothing sensation or cool in cold water for invigorating contrast.',
    features: [
      'Handblown 100% Borosilicate Body-Safe Glass',
      'Temperature-responsive (heats or cools in seconds)',
      'Dual-ended spiral and contoured bulb design',
      '100% Non-porous & effortless to sterilize',
      'Compatible with ALL lubricants (water, oil, silicone)',
      'Includes padded velvet presentation travel pouch'
    ],
    specs: {
      material: '100% Pure Handblown Borosilicate Glass',
      noiseLevel: '0 dB (100% Silent Organic)',
      batteryLife: 'Lifetime Durability',
      waterproof: '100% Waterproof & Dishwasher Safe',
      modes: 'N/A (Sensation Temperature Play)',
      dimensions: '180mm x 32mm x 30mm',
      charging: 'N/A',
      warranty: 'Lifetime Craftsmanship Guarantee'
    },
    colors: [
      { name: 'Crystal Clear', hex: '#E2E8F0' },
      { name: 'Smokey Obsidian Glass', hex: '#334155' }
    ],
    stockCount: 11,
    tags: ['Glass Dildo', 'Temperature Play', 'Hypoallergenic', 'Lifetime Warranty']
  },
  {
    id: 'aura-velvet-arc-contour',
    name: 'AURA Velvet Arc Contour',
    subtitle: 'Dual Density Curved Contour Intimacy Dildo',
    category: 'personal-wellness',
    categoryLabel: 'Personal Wellness',
    price: 155,
    originalPrice: 180,
    rating: 4.91,
    reviewCount: 198,
    isBestSeller: false,
    isNewArrival: true,
    image: dildoErgonomicImg,
    secondaryImage: dildoObsidianImg,
    gallery: [
      dildoErgonomicImg,
      dildoObsidianImg,
      dildoGlassImg
    ],
    description: 'Silky dual-density silicone dildo massager featuring flexible contours, responsive G-spot curve, and warm body-touch technology.',
    longDescription: 'Engineered for smooth insertion and precise internal stimulation. The Velvet Arc combines a soft exterior cushion with a firm internal core to replicate natural sensation. Includes a magnetic USB rechargeable multi-frequency motor with silent acoustics.',
    features: [
      'Dual-density soft silicone skin with firm inner core',
      'Ergonomic G-spot curve for targeted stimulation',
      'Whisper motor (< 32 dB)',
      '10 vibration patterns + 5 speed intensities',
      'Submersible IPX7 waterproof design',
      'Discreet lockable travel mode'
    ],
    specs: {
      material: 'Dual-Density Medical Grade Silicone',
      noiseLevel: '< 32 dB',
      batteryLife: '2.5 Hours Continuous Use',
      waterproof: 'IPX7 Waterproof',
      modes: '10 Vibration Patterns + 5 Speeds',
      dimensions: '185mm x 36mm x 33mm',
      charging: 'Magnetic USB Cable',
      warranty: '2-Year Unlimited Replacement'
    },
    colors: [
      { name: 'Velvet Violet', hex: '#581C87' },
      { name: 'Obsidian Black', hex: '#121214' }
    ],
    vibrationPatterns: ['Continuous Pulse', 'Rhythmic Wave', 'Deep Resonance', 'Escalating Climax'],
    stockCount: 22,
    tags: ['Dual Density', 'Ergonomic Dildo', 'Waterproof', 'WhisperQuiet']
  }
];
