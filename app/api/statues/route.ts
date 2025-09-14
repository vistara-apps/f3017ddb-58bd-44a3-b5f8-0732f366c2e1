import { NextRequest, NextResponse } from 'next/server';
import { Statue } from '../../../lib/types';

// In-memory storage for demo purposes
// In production, this would be replaced with a database
let statues: Statue[] = [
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

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');
    const lat = searchParams.get('lat');
    const lon = searchParams.get('lon');
    const radius = searchParams.get('radius') || '10'; // Default 10km radius

    let filteredStatues = statues.filter(statue => statue.isPublic);

    // Filter by user if specified
    if (userId) {
      filteredStatues = filteredStatues.filter(statue => statue.creatorUserId === userId);
    }

    // Filter by location if coordinates provided
    if (lat && lon) {
      const userLat = parseFloat(lat);
      const userLon = parseFloat(lon);
      const searchRadius = parseFloat(radius);

      filteredStatues = filteredStatues.filter(statue => {
        const distance = calculateDistance(
          userLat,
          userLon,
          statue.coordinates.lat,
          statue.coordinates.lon
        );
        return distance <= searchRadius;
      });

      // Sort by distance
      filteredStatues.sort((a, b) => {
        const distA = calculateDistance(userLat, userLon, a.coordinates.lat, a.coordinates.lon);
        const distB = calculateDistance(userLat, userLon, b.coordinates.lat, b.coordinates.lon);
        return distA - distB;
      });
    }

    return NextResponse.json({
      success: true,
      data: filteredStatues,
      count: filteredStatues.length
    });
  } catch (error) {
    console.error('Error fetching statues:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch statues' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      creatorUserId,
      name,
      description,
      coordinates,
      themeSettings,
      isPublic = true
    } = body;

    // Validate required fields
    if (!creatorUserId || !name || !description || !coordinates) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Generate unique statue ID
    const statueId = `statue_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

    // Create new statue
    const newStatue: Statue = {
      statueId,
      creatorUserId,
      name,
      description,
      modelUrl: `/models/${themeSettings?.materialType || 'marble'}_statue.glb`,
      coordinates,
      creationTimestamp: new Date().toISOString(),
      themeSettings: themeSettings || {
        adaptToLight: true,
        preferredTheme: 'auto',
        materialType: 'marble'
      },
      isPublic
    };

    // Add to storage
    statues.push(newStatue);

    return NextResponse.json({
      success: true,
      data: newStatue
    }, { status: 201 });
  } catch (error) {
    console.error('Error creating statue:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to create statue' },
      { status: 500 }
    );
  }
}

// Helper function to calculate distance between two coordinates
function calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371; // Earth's radius in kilometers
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a =
    Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLon/2) * Math.sin(dLon/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  return R * c;
}

