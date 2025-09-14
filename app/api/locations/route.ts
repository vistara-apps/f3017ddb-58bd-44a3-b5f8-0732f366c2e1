import { NextRequest, NextResponse } from 'next/server';
import { Location } from '../../../lib/types';

// In-memory storage for demo purposes
// In production, this would be replaced with a database
let locations: Location[] = [
  {
    locationId: 'loc_001',
    name: 'Times Square',
    coordinates: { lat: 40.7589, lon: -73.9851, alt: 0 }
  },
  {
    locationId: 'loc_002',
    name: 'Central Park',
    coordinates: { lat: 40.7829, lon: -73.9654, alt: 0 }
  },
  {
    locationId: 'loc_003',
    name: 'Brooklyn Bridge',
    coordinates: { lat: 40.7061, lon: -73.9969, alt: 0 }
  },
  {
    locationId: 'loc_004',
    name: 'Empire State Building',
    coordinates: { lat: 40.7484, lon: -73.9857, alt: 0 }
  }
];

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const lat = searchParams.get('lat');
    const lon = searchParams.get('lon');
    const radius = searchParams.get('radius') || '5'; // Default 5km radius
    const name = searchParams.get('name');

    let filteredLocations = locations;

    // Filter by name if specified
    if (name) {
      filteredLocations = filteredLocations.filter(location =>
        location.name.toLowerCase().includes(name.toLowerCase())
      );
    }

    // Filter by location if coordinates provided
    if (lat && lon) {
      const userLat = parseFloat(lat);
      const userLon = parseFloat(lon);
      const searchRadius = parseFloat(radius);

      filteredLocations = filteredLocations.filter(location => {
        const distance = calculateDistance(
          userLat,
          userLon,
          location.coordinates.lat,
          location.coordinates.lon
        );
        return distance <= searchRadius;
      });

      // Sort by distance
      filteredLocations.sort((a, b) => {
        const distA = calculateDistance(userLat, userLon, a.coordinates.lat, a.coordinates.lon);
        const distB = calculateDistance(userLat, userLon, b.coordinates.lat, b.coordinates.lon);
        return distA - distB;
      });
    }

    return NextResponse.json({
      success: true,
      data: filteredLocations,
      count: filteredLocations.length
    });
  } catch (error) {
    console.error('Error fetching locations:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch locations' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, coordinates } = body;

    // Validate required fields
    if (!name || !coordinates) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields: name and coordinates' },
        { status: 400 }
      );
    }

    // Generate unique location ID
    const locationId = `loc_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

    // Create new location
    const newLocation: Location = {
      locationId,
      name,
      coordinates
    };

    // Add to storage
    locations.push(newLocation);

    return NextResponse.json({
      success: true,
      data: newLocation
    }, { status: 201 });
  } catch (error) {
    console.error('Error creating location:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to create location' },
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

