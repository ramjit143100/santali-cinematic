
import { Content, User, Plan } from './types';

export const INITIAL_CONTENT: Content[] = [
  {
    id: '1',
    title: 'Baha Parba: The Flower Festival',
    description: 'A beautiful documentary exploring the sacred rituals and vibrant dances of the Santali Baha festival.',
    thumbnail: 'https://images.unsplash.com/photo-1514222709107-a180c68d72b4?q=80&w=400&auto=format&fit=crop',
    banner: 'https://images.unsplash.com/photo-1514222709107-a180c68d72b4?q=80&w=1200&auto=format&fit=crop',
    type: 'movie',
    category: 'Culture',
    year: 2024,
    rating: 9.8,
    duration: '1h 45m',
    videoUrl: 'https://sample-videos.com/video123/mp4/720/big_buck_bunny_720p_1mb.mp4',
    isFeatured: true,
    isTrending: true
  },
  {
    id: '2',
    title: 'Dharti Ma',
    description: 'A powerful drama about a Santal village fighting to protect their ancestral lands and sacred groves.',
    thumbnail: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=400&auto=format&fit=crop',
    banner: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=1200&auto=format&fit=crop',
    type: 'movie',
    category: 'Drama',
    year: 2023,
    rating: 8.9,
    duration: '2h 15m',
    videoUrl: 'https://sample-videos.com/video123/mp4/720/big_buck_bunny_720p_1mb.mp4',
    isTrending: true
  },
  {
    id: '3',
    title: 'Sereñ: The Village Echo',
    description: 'A musical journey through the traditional songs and melodies of the Santal tribe.',
    thumbnail: 'https://images.unsplash.com/photo-1493225255756-d9584f8606e9?q=80&w=400&auto=format&fit=crop',
    banner: 'https://images.unsplash.com/photo-1493225255756-d9584f8606e9?q=80&w=1200&auto=format&fit=crop',
    type: 'series',
    category: 'Musical',
    year: 2024,
    rating: 9.2,
    duration: '8 Episodes',
    videoUrl: 'https://sample-videos.com/video123/mp4/720/big_buck_bunny_720p_1mb.mp4'
  },
  {
    id: '4',
    title: 'Kherwal Legends',
    description: 'Epic animated retelling of the creation myths and historical journeys of the Santali people.',
    thumbnail: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=400&auto=format&fit=crop',
    banner: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=1200&auto=format&fit=crop',
    type: 'series',
    category: 'Animation',
    year: 2024,
    rating: 9.5,
    duration: '12 Episodes',
    videoUrl: 'https://sample-videos.com/video123/mp4/720/big_buck_bunny_720p_1mb.mp4'
  }
];

export const INITIAL_USERS: User[] = [
  { id: 'u1', name: 'Ramjit Baskey', email: 'ramjitbaskey2@gmail.com', avatar: 'https://picsum.photos/seed/u1/100', plan: 'Premium', status: 'Active', joinedAt: '2023-10-15' },
  { id: 'u2', name: 'Sumi Murmu', email: 'sumi@example.com', avatar: 'https://picsum.photos/seed/u2/100', plan: 'Free', status: 'Active', joinedAt: '2023-11-20' }
];

export const PLANS: Plan[] = [
  { id: 'p1', name: 'Basic', price: 0, features: ['720p Streaming', 'Santali Originals', '1 Device'] },
  { id: 'p2', name: 'Premium', price: 199, features: ['4K Ultra HD', 'No Ads', 'Offline Downloads', '4 Devices'] }
];
