import { FAQItem, Article } from '../types';

export const FAQS: FAQItem[] = [
  {
    id: 'faq-1',
    category: 'shipping',
    question: 'How discreet is the shipping packaging?',
    answer: 'Your privacy is our absolute highest priority. All orders are dispatched in plain, unbranded brown or matte black shipping boxes or padded envelopes with no mention of "AURA", "adult", or product descriptions. The return sender name on the shipping label is discreetly listed as "AW Logistics Center".'
  },
  {
    id: 'faq-2',
    category: 'privacy',
    question: 'What name will appear on my credit card statement?',
    answer: 'Your bank statement will display a neutral, non-descript billing descriptor: "AW-RETAIL ONLINE" or "LOGISTICS SERVICES". There is zero indication of personal wellness or adult products on your billing receipts.'
  },
  {
    id: 'faq-3',
    category: 'warranty',
    question: 'What is the warranty policy on AURA products?',
    answer: 'All electronic AURA wellness devices come with a 2-Year Unlimited Replacement Guarantee. If your product experiences any mechanical or battery defect within two years, we will ship a brand new replacement immediately with express stealth shipping.'
  },
  {
    id: 'faq-4',
    category: 'returns',
    question: 'Can I return an item?',
    answer: 'Unopened products in their original factory tamper-evident seal can be returned within 30 days for a full refund. Due to health & hygiene regulations, opened intimate wellness devices cannot be returned once the security seal is broken unless defective under warranty.'
  },
  {
    id: 'faq-5',
    category: 'care',
    question: 'How do I clean and maintain body-safe silicone devices?',
    answer: 'Clean your device before and after every use with warm water and a specialized alcohol-free, antibacterial toy cleanser or mild unscented soap. Pat dry with a lint-free cloth and store in the included satin breathable pouch away from direct sunlight.'
  },
  {
    id: 'faq-6',
    category: 'care',
    question: 'Can I use oil-based lubricants with silicone massagers?',
    answer: 'We recommend using only 100% water-based lubricants (such as our Velvet Nectar Organic Serum) with silicone products. Silicone lubricants or heavy natural oils can degrade medical-grade silicone over time.'
  }
];

export const ARTICLES: Article[] = [
  {
    id: 'art-1',
    title: 'The Art of Mindful Intimacy: Elevating Connection and Sensory Play',
    category: 'Wellness & Mindfulness',
    readTime: '4 min read',
    excerpt: 'Discover how slow touch, deep breathing, and ambient sensory environments enhance intimacy for individuals and couples.',
    author: 'Dr. Elena Vance, Sexologist & Wellness Lead',
    date: 'July 24, 2026',
    image: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&q=80&w=800',
    content: [
      'Intimacy is deeply tied to nervous system relaxation. When we slow down and intentionally curate our environment—adjusting warm lighting, using soothing botanicals, and removing digital distractions—our brain shifts into a receptive state.',
      'Using low-frequency acoustic vibrations and body-safe ergonomics allows individuals and partners to explore sensory resonance without tension or expectation.',
      'Key practices include rhythmic breathing, temperature play, and prioritizing bodily comfort above all else.'
    ]
  },
  {
    id: 'art-2',
    title: 'Silicone Safety & Material Science: What Goes on Your Body Matters',
    category: 'Material Science',
    readTime: '5 min read',
    excerpt: 'A comprehensive guide to platinum-cured medical-grade silicone, phthalate-free metals, and pH-balanced lubricants.',
    author: 'Marcus Sterling, Materials Engineer',
    date: 'July 18, 2026',
    image: 'https://images.unsplash.com/photo-1608248597263-00079e964474?auto=format&fit=crop&q=80&w=800',
    content: [
      'Not all silicone is created equal. Cheap consumer products often blend industrial silicone with toxic fillers, plasticizers, and porous rubber that harbor bacteria.',
      'AURA uses only 100% non-porous platinum-cured medical grade silicone that is biocompatible, hypoallergenic, and free from phthalates, BPA, or heavy metals.',
      'Pairing high-grade silicone with water-based organic serums ensures your body remains in optimal pH balance.'
    ]
  }
];
