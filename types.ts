export interface CollectionItem {
  id: string;
  title: string;
  description: string;
  image: string;
  tagline: string;
}

export interface Amenity {
  id: string;
  title: string;
  image: string;
}

export interface MoodboardItem {
  id: number;
  image: string;
  alt: string;
  hoverText: string;
}