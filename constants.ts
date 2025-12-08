import { CollectionItem, Amenity, MoodboardItem } from './types';

export const APP_NAME = "PRESTIGE";
export const TAGLINE = "La Maison d’Architecture";

export const COLLECTIONS: CollectionItem[] = [
  {
    id: 'haute-couture',
    title: 'La Collection Haute Couture',
    tagline: 'The Flagship',
    description: 'An exclusive series of residences crafted with runway-level sophistication.',
    image: 'https://picsum.photos/seed/archi1/600/800'
  },
  {
    id: 'pret-a-vivre',
    title: 'La Collection Prêt-à-Vivre',
    tagline: 'Modern Living',
    description: 'Modern luxury, ready to be lived in with effortless elegance.',
    image: 'https://picsum.photos/seed/archi2/600/800'
  },
  {
    id: 'editions-limitees',
    title: 'Les Éditions Limitées',
    tagline: 'Bespoke',
    description: 'Ultra-private, ultra-bespoke homes created for collectors of distinction.',
    image: 'https://picsum.photos/seed/archi3/600/800'
  }
];

export const AMENITIES: Amenity[] = [
  { id: '1', title: 'Parisian Salon Lounge', image: 'https://picsum.photos/seed/lounge/800/600' },
  { id: '2', title: 'Signature Tea Room', image: 'https://picsum.photos/seed/tea/800/600' },
  { id: '3', title: 'Private Perfume Library', image: 'https://picsum.photos/seed/perfume/800/600' },
  { id: '4', title: 'Rose Garden Terrace', image: 'https://picsum.photos/seed/garden/800/600' },
];

export const MOODBOARD_ITEMS: MoodboardItem[] = [
  { id: 1, image: 'https://picsum.photos/seed/detail1/400/400', alt: 'Molding', hoverText: 'Hand-Carved Moldings' },
  { id: 2, image: 'https://picsum.photos/seed/detail2/400/400', alt: 'Marble', hoverText: 'Carrara Marble' },
  { id: 3, image: 'https://picsum.photos/seed/detail3/400/400', alt: 'Gold', hoverText: 'Brass Accents' },
  { id: 4, image: 'https://picsum.photos/seed/detail4/400/400', alt: 'Velvet', hoverText: 'Silk Velvet' },
  { id: 5, image: 'https://picsum.photos/seed/detail5/400/400', alt: 'Facade', hoverText: 'Haussmann Facade' },
  { id: 6, image: 'https://picsum.photos/seed/detail6/400/400', alt: 'Staircase', hoverText: 'Grand Staircase' },
];