'use client';

import { useState, useEffect } from 'react';

// Force dynamic rendering to avoid WagmiProvider issues during static generation
export const dynamic = 'force-dynamic';
export const runtime = 'edge';
// import { useMiniKit } from '@coinbase/onchainkit/minikit';
import { ActionBar } from '../components/ActionBar';
import { ARView } from '../components/ARView';
import { DiscoveryFeed } from '../components/DiscoveryFeed';
import { CreationPanel } from '../components/CreationPanel';
import { StatueCard } from '../components/StatueCard';
import { Statue, User, Location } from '../lib/types';
import { mockStatues, mockUser } from '../lib/mockData';

type ViewMode = 'discover' | 'ar' | 'create';

export default function Home() {
  // const { user: miniKitUser } = useMiniKit();
  const miniKitUser = null as any; // Placeholder for user context
  const [viewMode, setViewMode] = useState<ViewMode>('discover');
  const [statues, setStatues] = useState<Statue[]>(mockStatues);
  const [selectedStatue, setSelectedStatue] = useState<Statue | null>(null);
  const [userLocation, setUserLocation] = useState<Location | null>(null);
  const [isCreationPanelOpen, setIsCreationPanelOpen] = useState(false);
  const [currentUser] = useState<User>(mockUser);

  // Simulate getting user location
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            locationId: 'current',
            name: 'Current Location',
            coordinates: {
              lat: position.coords.latitude,
              lon: position.coords.longitude
            }
          });
        },
        (error) => {
          console.log('Location access denied, using default location');
          setUserLocation({
            locationId: 'default',
            name: 'Default Location',
            coordinates: { lat: 40.7128, lon: -74.0060 }
          });
        }
      );
    }
  }, []);

  const handleCreateStatue = (newStatue: Omit<Statue, 'statueId' | 'creationTimestamp'>) => {
    const statue: Statue = {
      ...newStatue,
      statueId: `statue_${Date.now()}`,
      creationTimestamp: new Date().toISOString(),
    };
    setStatues(prev => [statue, ...prev]);
    setIsCreationPanelOpen(false);
    setViewMode('discover');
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

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="glass-morphism border-b border-neon-blue/20 p-4">
        <div className="max-w-3xl mx-auto flex items-center justify-between">
          <h1 className="text-2xl font-bold neon-text text-neon-blue">
            ChronoSculpt
          </h1>
          <div className="flex items-center gap-2">
            {miniKitUser && (
              <div className="text-sm text-text-primary-dark">
                {miniKitUser.displayName || 'User'}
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

        {viewMode === 'create' && (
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
