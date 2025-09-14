import { Statue, User } from './types';

export const mockUser: User = {
  userId: 'fid_12345',
  username: 'sculptor_prime',
  profilePicUrl: '/api/placeholder/32/32'
};

export const mockStatues: Statue[] = [
  {
    statueId: 'statue_001',
    creatorUserId: 'fid_12345',
    name: 'Neon Guardian',
    description: 'A cyberpunk sentinel watching over the digital realm',
    modelUrl: '/models/neon_guardian.glb',
    coordinates: { lat: 40.7128, lon: -74.0060, alt: 0 },
    creationTimestamp: '2024-01-15T10:30:00Z',
    themeSettings: {
      adaptToLight: true,
      preferredTheme: 'dark',
      materialType: 'neon'
    },
    isPublic: true
  },
  {
    statueId: 'statue_002',
    creatorUserId: 'fid_67890',
    name: 'Crystal Dreamer',
    description: 'A translucent figure lost in eternal contemplation',
    modelUrl: '/models/crystal_dreamer.glb',
    coordinates: { lat: 40.7589, lon: -73.9851, alt: 0 },
    creationTimestamp: '2024-01-14T15:45:00Z',
    themeSettings: {
      adaptToLight: true,
      preferredTheme: 'auto',
      materialType: 'crystal'
    },
    isPublic: true
  },
  {
    statueId: 'statue_003',
    creatorUserId: 'fid_11111',
    name: 'Bronze Titan',
    description: 'A classical statue with modern AR enhancements',
    modelUrl: '/models/bronze_titan.glb',
    coordinates: { lat: 40.7505, lon: -73.9934, alt: 0 },
    creationTimestamp: '2024-01-13T09:20:00Z',
    themeSettings: {
      adaptToLight: false,
      preferredTheme: 'light',
      materialType: 'bronze'
    },
    isPublic: true
  },
  {
    statueId: 'statue_004',
    creatorUserId: 'fid_22222',
    name: 'Marble Muse',
    description: 'Elegant marble sculpture inspired by ancient art',
    modelUrl: '/models/marble_muse.glb',
    coordinates: { lat: 40.7614, lon: -73.9776, alt: 0 },
    creationTimestamp: '2024-01-12T14:10:00Z',
    themeSettings: {
      adaptToLight: true,
      preferredTheme: 'light',
      materialType: 'marble'
    },
    isPublic: true
  }
];
