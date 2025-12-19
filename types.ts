
export type ContentType = 'movie' | 'series';

export interface Content {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  banner: string;
  type: ContentType;
  category: string;
  year: number;
  rating: number;
  duration: string;
  videoUrl: string;
  isTrending?: boolean;
  isFeatured?: boolean;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  plan: 'Free' | 'Premium';
  status: 'Active' | 'Blocked';
  joinedAt: string;
  language?: string;
}

export interface Plan {
  id: string;
  name: string;
  price: number;
  features: string[];
}
