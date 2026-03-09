import { Product } from './types';

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'AeroMax V1',
    price: 159.99,
    category: 'Running',
    description: 'Engineered for speed and ultimate comfort with our proprietary cloud-foam technology.',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=800',
    details: ['Breathable mesh upper', 'Responsive cushioning', 'Durable rubber outsole'],
    colors: ['Orange', 'Black', 'White']
  },
  {
    id: '2',
    name: 'Court King High',
    price: 189.99,
    category: 'Basketball',
    description: 'Dominate the court with superior ankle support and high-traction grip.',
    image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&q=80&w=800',
    details: ['High-top support', 'Padded collar', 'Reinforced toe cap'],
    colors: ['Red', 'White', 'Blue']
  },
  {
    id: '3',
    name: 'Urban Glide',
    price: 129.99,
    category: 'Lifestyle',
    description: 'The perfect daily driver. Minimalist design meets maximum comfort.',
    image: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&q=80&w=800',
    details: ['Premium leather', 'Memory foam insole', 'Sleek profile'],
    colors: ['White', 'Grey', 'Black']
  },
  {
    id: '4',
    name: 'Street Shredder',
    price: 110.00,
    category: 'Skateboarding',
    description: 'Built to take a beating. Extra-thick suede and vulcanized soles for ultimate board feel.',
    image: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&q=80&w=800',
    details: ['Suede upper', 'Vulcanized sole', 'Impact protection'],
    colors: ['Black', 'Brown', 'Green']
  },
  {
    id: '5',
    name: 'Neon Sprint',
    price: 145.00,
    category: 'Running',
    description: 'High-visibility performance gear for the night runners.',
    image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&q=80&w=800',
    details: ['Reflective elements', 'Lightweight build', 'Energy return'],
    colors: ['Neon Green', 'Black']
  },
  {
    id: '6',
    name: 'Retro Hoop',
    price: 175.00,
    category: 'Basketball',
    description: 'Classic 90s aesthetic with modern performance tech hidden inside.',
    image: 'https://images.unsplash.com/photo-1512374382149-4332c6c021f1?auto=format&fit=crop&q=80&w=800',
    details: ['Retro design', 'Air-cushioned sole', 'Premium materials'],
    colors: ['White/Red', 'Black/Gold']
  },
  {
    id: '7',
    name: 'Zen Walker',
    price: 99.99,
    category: 'Lifestyle',
    description: 'Light as air. Designed for those who spend all day on their feet.',
    image: 'https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&q=80&w=800',
    details: ['Knit upper', 'Slip-on design', 'Ultra-soft sole'],
    colors: ['Beige', 'Navy', 'Olive']
  },
  {
    id: '8',
    name: 'Flip Master',
    price: 115.00,
    category: 'Skateboarding',
    description: 'Pro-grade skate shoes with double-stitched panels for durability.',
    image: 'https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&q=80&w=800',
    details: ['Double stitching', 'Cupsole construction', 'Breathable tongue'],
    colors: ['Black/White', 'Red/Black']
  },
  {
    id: '9',
    name: 'Trail Blazer',
    price: 165.00,
    category: 'Running',
    description: 'Aggressive tread for off-road adventures. Waterproof and rugged.',
    image: 'https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?auto=format&fit=crop&q=80&w=800',
    details: ['Gore-Tex lining', 'All-terrain grip', 'Stability shank'],
    colors: ['Earth', 'Forest', 'Shadow']
  },
  {
    id: '10',
    name: 'Cloud Walker',
    price: 139.99,
    category: 'Lifestyle',
    description: 'Walking on clouds is no longer a dream. Pure comfort in every step.',
    image: 'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&q=80&w=800',
    details: ['Seamless upper', 'Plush cushioning', 'Flexible sole'],
    colors: ['Sky Blue', 'Cloud White']
  },
  {
    id: '11',
    name: 'Dunk Pro',
    price: 195.00,
    category: 'Basketball',
    description: 'The ultimate performance shoe for high-flyers and power players.',
    image: 'https://images.unsplash.com/photo-1579338559194-a162d19bf842?auto=format&fit=crop&q=80&w=800',
    details: ['Zoom air unit', 'Lockdown lacing', 'Multi-directional traction'],
    colors: ['Purple', 'Yellow', 'Black']
  },
  {
    id: '12',
    name: 'Vibe Check',
    price: 125.00,
    category: 'Lifestyle',
    description: 'Bold colors, bold moves. Make a statement wherever you go.',
    image: 'https://images.unsplash.com/photo-1514989940723-e8e51635b782?auto=format&fit=crop&q=80&w=800',
    details: ['Multi-color panels', 'Chunky sole', 'Retro vibes'],
    colors: ['Multi', 'Pastel']
  }
];

export const CATEGORIES: Product['category'][] = ['Running', 'Basketball', 'Lifestyle', 'Skateboarding'];
