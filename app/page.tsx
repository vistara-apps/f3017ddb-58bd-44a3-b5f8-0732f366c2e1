'use client';

import { useState, useEffect } from 'react';
import { useMiniKit } from '@coinbase/minikit';
import { ActionBar } from '../components/ActionBar';
import { ARView } from '../components/ARView';
import { DiscoveryFeed } from '../components/DiscoveryFeed';
import { CreationPanel } from '../components/CreationPanel';
import { StatueCard } from '../components/StatueCard';
import { LoadingScreen } from '../components/LoadingSpinner';
import { Statue, User, Location } from '../lib/types';
import { statuesApi, usersApi } from '../lib/api';

type ViewMode = 'discover' | 'ar' | 'create';

export default function Home() {
  const { user: miniKitUser } = useMiniKit();
  const [viewMode, setViewMode] = useState<ViewMode>('discover');
  const [statues, setStatues] = useState<Statue[]>([]);
  const [selectedStatue, setSelectedStatue] = useState<Statue | null>(null);
  const [userLocation, setUserLocation] = useState<Location | null>(null);
  const [isCreationPanelOpen, setIsCreationPanelOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Initialize user and fetch data
  useEffect(() => {
    const initializeApp = async () => {
      try {
        setIsLoading(true);
        setError(null);

        // Handle user authentication
        if (miniKitUser) {
          // Try to get existing user or create new one
          const userResponse = await usersApi.getUsers({ userId: miniKitUser.fid.toString() });
          if (userResponse.success && userResponse.data && userResponse.data.length > 0) {
            setCurrentUser(userResponse.data[0]);
          } else {
            // Create new user
            const newUserResponse = await usersApi.createUser({
              userId: miniKitUser.fid.toString(),
              username: miniKitUser.username || `user_${miniKitUser.fid}`,
              profilePicUrl: miniKitUser.pfpUrl
            });
            if (newUserResponse.success && newUserResponse.data) {
              setCurrentUser(newUserResponse.data);
            }
          }
        } else {
          // Use default user for demo
          setCurrentUser({
            userId: 'demo_user',
            username: 'demo_artist',
            profilePicUrl: '/api/placeholder/32/32'
          });
        }

        // Get user location
        if (navigator.geolocation) {
          navigator.geolocation.getCurrentPosition(
            async (position) => {
              const location = {
                locationId: 'current',
                name: 'Current Location',
                coordinates: {
                  lat: position.coords.latitude,
                  lon: position.coords.longitude
                }
              };
              setUserLocation(location);

              // Fetch nearby statues
              await fetchNearbyStatues(position.coords.latitude, position.coords.longitude);
            },
            async (error) => {
              console.log('Location access denied, using default location');
              const defaultLocation = {
                locationId: 'default',
                name: 'Default Location',
                coordinates: { lat: 40.7128, lon: -74.0060 }
              };
              setUserLocation(defaultLocation);

              // Fetch statues with default location
              await fetchNearbyStatues(40.7128, -74.0060);
            }
          );
        } else {
          // Fallback for browsers without geolocation
          const defaultLocation = {
            locationId: 'default',
            name: 'Default Location',
            coordinates: { lat: 40.7128, lon: -74.0060 }
          };
          setUserLocation(defaultLocation);
          await fetchNearbyStatues(40.7128, -74.0060);
        }
      } catch (err) {
        console.error('Error initializing app:', err);
        setError('Failed to initialize app. Please refresh the page.');
      } finally {
        setIsLoading(false);
      }
    };

    initializeApp();
  }, [miniKitUser]);

  // Fetch nearby statues
  const fetchNearbyStatues = async (lat: number, lon: number) => {
    try {
      const response = await statuesApi.getStatues({
        lat,
        lon,
        radius: 10 // 10km radius
      });

      if (response.success && response.data) {
        setStatues(response.data);
      } else {
        console.error('Failed to fetch statues:', response.error);
        setError('Failed to load statues. Please try again.');
      }
    } catch (err) {
      console.error('Error fetching statues:', err);
      setError('Failed to load statues. Please try again.');
    }
  };

  const handleCreateStatue = async (newStatue: Omit<Statue, 'statueId' | 'creationTimestamp'>) => {
    try {
      setError(null);

      const response = await statuesApi.createStatue(newStatue);

      if (response.success && response.data) {
        setStatues(prev => [response.data!, ...prev]);
        setIsCreationPanelOpen(false);
        setViewMode('discover');
      } else {
        setError(response.error || 'Failed to create statue');
      }
    } catch (err) {
      console.error('Error creating statue:', err);
      setError('Failed to create statue. Please try again.');
    }
  };

  const handleViewInAR = (statue: Statue) => {
    setSelectedStatue(statue);
    setViewMode('ar');
  };

  const nearbyStatues = statues.filter(statue => {
    if (!userLocation) return true;
    // Simple distance calculation for demo
    const distance = Math.sqrt(
      Math.pow(statue.coordinates.lat - userLocation.coordinates.lat, 2) +
      Math.pow(statue.coordinates.lon - userLocation.coordinates.lon, 2)
    );
    return distance < 0.1; // Within ~11km for demo purposes
  });

  // Show loading state
  if (isLoading) {
    return <LoadingScreen message="Loading ChronoSculpt..." />;
  }

  // Show error state
  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center cyberpunk-bg p-4">
        <div className="text-center max-w-md">
          <div className="text-6xl mb-4">⚠️</div>
          <h2 className="text-xl font-bold text-white mb-2">Something went wrong</h2>
          <p className="text-white/70 mb-4">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="px-6 py-2 bg-neon-blue/20 text-neon-blue border border-neon-blue/40 rounded-md hover:bg-neon-blue/30 transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="glass-morphism border-b border-neon-blue/20 p-4">
        <div className="max-w-3xl mx-auto flex items-center justify-between">
          <h1 className="text-2xl font-bold neon-text text-neon-blue">
            ChronoSculpt
          </h1>
          <div className="flex items-center gap-2">
            {currentUser && (
              <div className="text-sm text-text-primary-dark">
                {currentUser.username}
              </div>
            )}
            <div className="w-8 h-8 rounded-full bg-neon-pink/20 border border-neon-pink/40" />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 relative">
        {viewMode === 'discover' && (
          <div className="max-w-3xl mx-auto p-4">
            <div className="mb-6">
              <h2 className="text-xl font-semibold mb-2 text-text-primary-dark">
                Nearby Statues
              </h2>
              <p className="text-sm text-text-primary-dark/70">
                {nearbyStatues.length} statues found in your area
              </p>
            </div>
            
            <DiscoveryFeed
              statues={nearbyStatues}
              onViewInAR={handleViewInAR}
              variant="grid"
            />
          </div>
        )}

        {viewMode === 'ar' && selectedStatue && (
          <ARView
            statue={selectedStatue}
            userLocation={userLocation}
            onClose={() => setViewMode('discover')}
          />
        )}

        {viewMode === 'create' && currentUser && (
          <div className="max-w-3xl mx-auto p-4">
            <CreationPanel
              isVisible={true}
              onCreateStatue={handleCreateStatue}
              onClose={() => setViewMode('discover')}
              userLocation={userLocation}
              currentUser={currentUser}
            />
          </div>
        )}
      </main>

      {/* Action Bar */}
      <ActionBar
        currentMode={viewMode}
        onModeChange={setViewMode}
        onCreateStatue={() => setViewMode('create')}
        variant="default"
      />
    </div>
  );
}
