'use client';

import { useState, useEffect } from 'react';
import { cn } from '../lib/utils';
import { ARViewProps } from '../lib/types';
import { X, RotateCcw, ZoomIn, ZoomOut, Move3D } from 'lucide-react';

export function ARView({ statue, userLocation, onClose }: ARViewProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [rotation, setRotation] = useState(0);
  const [scale, setScale] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    // Simulate AR model loading
    const timer = setTimeout(() => setIsLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  const handleRotate = () => {
    setRotation(prev => (prev + 45) % 360);
  };

  const handleZoomIn = () => {
    setScale(prev => Math.min(prev + 0.2, 3));
  };

  const handleZoomOut = () => {
    setScale(prev => Math.max(prev - 0.2, 0.5));
  };

  const handleReset = () => {
    setRotation(0);
    setScale(1);
    setPosition({ x: 0, y: 0 });
  };

  return (
    <div className="fixed inset-0 bg-black/90 z-50">
      {/* AR Camera View Simulation */}
      <div className="relative w-full h-full ar-overlay">
        {/* Header */}
        <div className="absolute top-0 left-0 right-0 z-10 p-4">
          <div className="flex items-center justify-between">
            <button
              onClick={onClose}
              className="p-2 rounded-full glass-morphism text-white hover:bg-white/20 transition-colors"
            >
              <X size={24} />
            </button>
            <div className="text-center">
              <h3 className="text-white font-semibold">{statue.name}</h3>
              <p className="text-white/70 text-sm">AR View</p>
            </div>
            <div className="w-10" /> {/* Spacer */}
          </div>
        </div>

        {/* AR Content Area */}
        <div className="flex items-center justify-center h-full p-8">
          {isLoading ? (
            <div className="text-center">
              <div className="w-16 h-16 border-4 border-neon-blue border-t-transparent rounded-full animate-spin mx-auto mb-4" />
              <p className="text-white">Loading AR model...</p>
            </div>
          ) : (
            <div className="relative">
              {/* Simulated AR Statue */}
              <div 
                className={cn(
                  'w-64 h-64 rounded-lg flex items-center justify-center transition-all duration-300',
                  'glass-morphism border-2',
                  statue.themeSettings.materialType === 'neon' && 'border-neon-blue shadow-neon',
                  statue.themeSettings.materialType === 'crystal' && 'border-neon-purple',
                  statue.themeSettings.materialType === 'bronze' && 'border-accent',
                  statue.themeSettings.materialType === 'marble' && 'border-gray-300'
                )}
                style={{
                  transform: `rotate(${rotation}deg) scale(${scale}) translate(${position.x}px, ${position.y}px)`
                }}
              >
                <div className="text-center">
                  <div className={cn(
                    'text-6xl mb-4 animate-float',
                    statue.themeSettings.materialType === 'neon' && 'text-neon-blue animate-glow',
                    statue.themeSettings.materialType === 'crystal' && 'text-neon-purple',
                    statue.themeSettings.materialType === 'bronze' && 'text-accent',
                    statue.themeSettings.materialType === 'marble' && 'text-gray-300'
                  )}>
                    🗿
                  </div>
                  <p className="text-white text-sm font-medium">{statue.name}</p>
                </div>
              </div>

              {/* AR Anchor Points */}
              <div className="absolute -top-2 -left-2 w-4 h-4 border-2 border-neon-blue rounded-full animate-pulse" />
              <div className="absolute -top-2 -right-2 w-4 h-4 border-2 border-neon-blue rounded-full animate-pulse" />
              <div className="absolute -bottom-2 -left-2 w-4 h-4 border-2 border-neon-blue rounded-full animate-pulse" />
              <div className="absolute -bottom-2 -right-2 w-4 h-4 border-2 border-neon-blue rounded-full animate-pulse" />
            </div>
          )}
        </div>

        {/* AR Controls */}
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <div className="flex items-center justify-center gap-4">
            <button
              onClick={handleRotate}
              className="p-3 rounded-full glass-morphism text-white hover:bg-white/20 transition-colors"
              disabled={isLoading}
            >
              <RotateCcw size={20} />
            </button>
            <button
              onClick={handleZoomOut}
              className="p-3 rounded-full glass-morphism text-white hover:bg-white/20 transition-colors"
              disabled={isLoading}
            >
              <ZoomOut size={20} />
            </button>
            <button
              onClick={handleReset}
              className="p-3 rounded-full glass-morphism text-white hover:bg-white/20 transition-colors"
              disabled={isLoading}
            >
              <Move3D size={20} />
            </button>
            <button
              onClick={handleZoomIn}
              className="p-3 rounded-full glass-morphism text-white hover:bg-white/20 transition-colors"
              disabled={isLoading}
            >
              <ZoomIn size={20} />
            </button>
          </div>
          
          {/* Statue Info */}
          <div className="mt-4 text-center">
            <div className="glass-morphism rounded-lg p-3 max-w-sm mx-auto">
              <p className="text-white text-sm mb-1">{statue.description}</p>
              <p className="text-white/70 text-xs">
                Material: {statue.themeSettings.materialType} • 
                Theme: {statue.themeSettings.preferredTheme}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
