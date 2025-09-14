import { Statue, User, Location } from './types';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || '';

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  count?: number;
}

// Statues API
export const statuesApi = {
  async getStatues(params?: {
    userId?: string;
    lat?: number;
    lon?: number;
    radius?: number;
  }): Promise<ApiResponse<Statue[]>> {
    try {
      const searchParams = new URLSearchParams();
      if (params?.userId) searchParams.set('userId', params.userId);
      if (params?.lat) searchParams.set('lat', params.lat.toString());
      if (params?.lon) searchParams.set('lon', params.lon.toString());
      if (params?.radius) searchParams.set('radius', params.radius.toString());

      const response = await fetch(`${API_BASE_URL}/api/statues?${searchParams}`);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to fetch statues');
      }

      return data;
    } catch (error) {
      console.error('Error fetching statues:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error'
      };
    }
  },

  async createStatue(statueData: {
    creatorUserId: string;
    name: string;
    description: string;
    coordinates: { lat: number; lon: number; alt?: number };
    themeSettings: {
      adaptToLight: boolean;
      preferredTheme: 'light' | 'dark' | 'auto';
      materialType: 'marble' | 'bronze' | 'crystal' | 'neon';
    };
    isPublic?: boolean;
  }): Promise<ApiResponse<Statue>> {
    try {
      const response = await fetch(`${API_BASE_URL}/api/statues`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(statueData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to create statue');
      }

      return data;
    } catch (error) {
      console.error('Error creating statue:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error'
      };
    }
  }
};

// Users API
export const usersApi = {
  async getUsers(params?: {
    userId?: string;
    username?: string;
  }): Promise<ApiResponse<User[]>> {
    try {
      const searchParams = new URLSearchParams();
      if (params?.userId) searchParams.set('userId', params.userId);
      if (params?.username) searchParams.set('username', params.username);

      const response = await fetch(`${API_BASE_URL}/api/users?${searchParams}`);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to fetch users');
      }

      return data;
    } catch (error) {
      console.error('Error fetching users:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error'
      };
    }
  },

  async createUser(userData: {
    userId: string;
    username: string;
    profilePicUrl?: string;
  }): Promise<ApiResponse<User>> {
    try {
      const response = await fetch(`${API_BASE_URL}/api/users`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to create user');
      }

      return data;
    } catch (error) {
      console.error('Error creating user:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error'
      };
    }
  },

  async updateUser(userData: {
    userId: string;
    username?: string;
    profilePicUrl?: string;
  }): Promise<ApiResponse<User>> {
    try {
      const response = await fetch(`${API_BASE_URL}/api/users`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to update user');
      }

      return data;
    } catch (error) {
      console.error('Error updating user:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error'
      };
    }
  }
};

// Locations API
export const locationsApi = {
  async getLocations(params?: {
    lat?: number;
    lon?: number;
    radius?: number;
    name?: string;
  }): Promise<ApiResponse<Location[]>> {
    try {
      const searchParams = new URLSearchParams();
      if (params?.lat) searchParams.set('lat', params.lat.toString());
      if (params?.lon) searchParams.set('lon', params.lon.toString());
      if (params?.radius) searchParams.set('radius', params.radius.toString());
      if (params?.name) searchParams.set('name', params.name);

      const response = await fetch(`${API_BASE_URL}/api/locations?${searchParams}`);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to fetch locations');
      }

      return data;
    } catch (error) {
      console.error('Error fetching locations:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error'
      };
    }
  },

  async createLocation(locationData: {
    name: string;
    coordinates: { lat: number; lon: number; alt?: number };
  }): Promise<ApiResponse<Location>> {
    try {
      const response = await fetch(`${API_BASE_URL}/api/locations`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(locationData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to create location');
      }

      return data;
    } catch (error) {
      console.error('Error creating location:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error'
      };
    }
  }
};

// Farcaster integration utilities
export const farcasterApi = {
  async getUserProfile(fid: string): Promise<ApiResponse<any>> {
    try {
      // This would integrate with Farcaster Hubs in production
      // For now, return mock data
      return {
        success: true,
        data: {
          fid,
          username: `user_${fid}`,
          displayName: `User ${fid}`,
          profilePicture: '/api/placeholder/32/32'
        }
      };
    } catch (error) {
      console.error('Error fetching Farcaster profile:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error'
      };
    }
  }
};

// WebXR utilities for AR functionality
export const arApi = {
  async checkARSupport(): Promise<boolean> {
    if (typeof navigator === 'undefined') return false;

    // Check for WebXR support
    if ('xr' in navigator) {
      try {
        const supported = await (navigator as any).xr.isSessionSupported('immersive-ar');
        return supported;
      } catch {
        return false;
      }
    }

    // Fallback to ARKit/ARCore detection
    const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent);
    const isAndroid = /Android/.test(navigator.userAgent);

    return isIOS || isAndroid;
  },

  async requestARSession(): Promise<any> {
    if (typeof navigator === 'undefined') return null;

    try {
      if ('xr' in navigator) {
        const session = await (navigator as any).xr.requestSession('immersive-ar', {
          requiredFeatures: ['hit-test', 'dom-overlay'],
          domOverlay: { root: document.body }
        });
        return session;
      }
    } catch (error) {
      console.error('Error requesting AR session:', error);
      return null;
    }

    return null;
  }
};

