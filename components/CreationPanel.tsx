'use client';

import { useState } from 'react';
import { cn } from '../lib/utils';
import { CreationPanelProps, Statue } from '../lib/types';
import { X, Palette, Settings, MapPin, Save } from 'lucide-react';

export function CreationPanel({ 
  isVisible, 
  onCreateStatue, 
  onClose, 
  userLocation,
  currentUser 
}: CreationPanelProps) {
  const [statueName, setStatueName] = useState('');
  const [description, setDescription] = useState('');
  const [materialType, setMaterialType] = useState<'marble' | 'bronze' | 'crystal' | 'neon'>('marble');
  const [preferredTheme, setPreferredTheme] = useState<'light' | 'dark' | 'auto'>('auto');
  const [adaptToLight, setAdaptToLight] = useState(true);
  const [isPublic, setIsPublic] = useState(true);

  const materials = [
    { type: 'marble' as const, label: 'Marble', emoji: '🏛️', color: 'text-gray-300' },
    { type: 'bronze' as const, label: 'Bronze', emoji: '🥉', color: 'text-accent' },
    { type: 'crystal' as const, label: 'Crystal', emoji: '💎', color: 'text-neon-purple' },
    { type: 'neon' as const, label: 'Neon', emoji: '⚡', color: 'text-neon-blue' },
  ];

  const themes = [
    { type: 'light' as const, label: 'Light', emoji: '☀️' },
    { type: 'dark' as const, label: 'Dark', emoji: '🌙' },
    { type: 'auto' as const, label: 'Auto', emoji: '🌓' },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!statueName.trim() || !description.trim()) {
      return;
    }

    const newStatue: Omit<Statue, 'statueId' | 'creationTimestamp'> = {
      creatorUserId: currentUser.userId,
      name: statueName.trim(),
      description: description.trim(),
      modelUrl: `/models/${materialType}_statue.glb`,
      coordinates: userLocation?.coordinates || { lat: 40.7128, lon: -74.0060, alt: 0 },
      themeSettings: {
        adaptToLight,
        preferredTheme,
        materialType
      },
      isPublic
    };

    onCreateStatue(newStatue);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md glass-morphism rounded-lg border border-white/20">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-white/10">
          <h2 className="text-lg font-semibold text-text-primary-dark">Create Statue</h2>
          <button
            onClick={onClose}
            className="p-1 rounded-md text-text-primary-dark/70 hover:text-text-primary-dark hover:bg-white/10 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-4 space-y-4">
          {/* Basic Info */}
          <div className="space-y-3">
            <div>
              <label className="block text-sm font-medium text-text-primary-dark mb-1">
                Statue Name
              </label>
              <input
                type="text"
                value={statueName}
                onChange={(e) => setStatueName(e.target.value)}
                placeholder="Enter statue name..."
                className="w-full px-3 py-2 rounded-md bg-surface-dark/50 border border-white/20 text-text-primary-dark placeholder-text-primary-dark/50 focus:border-neon-blue/50 focus:outline-none transition-colors"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-text-primary-dark mb-1">
                Description
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe your statue..."
                rows={3}
                className="w-full px-3 py-2 rounded-md bg-surface-dark/50 border border-white/20 text-text-primary-dark placeholder-text-primary-dark/50 focus:border-neon-blue/50 focus:outline-none transition-colors resize-none"
                required
              />
            </div>
          </div>

          {/* Material Selection */}
          <div>
            <label className="block text-sm font-medium text-text-primary-dark mb-2">
              <Palette size={16} className="inline mr-1" />
              Material
            </label>
            <div className="grid grid-cols-2 gap-2">
              {materials.map((material) => (
                <button
                  key={material.type}
                  type="button"
                  onClick={() => setMaterialType(material.type)}
                  className={cn(
                    'p-3 rounded-md border transition-all duration-200 text-left',
                    materialType === material.type
                      ? 'border-neon-blue/50 bg-neon-blue/10'
                      : 'border-white/20 bg-surface-dark/30 hover:border-white/30'
                  )}
                >
                  <div className="flex items-center gap-2">
                    <span className="text-lg">{material.emoji}</span>
                    <span className={cn('text-sm font-medium', material.color)}>
                      {material.label}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Theme Settings */}
          <div>
            <label className="block text-sm font-medium text-text-primary-dark mb-2">
              <Settings size={16} className="inline mr-1" />
              Theme
            </label>
            <div className="flex gap-2">
              {themes.map((theme) => (
                <button
                  key={theme.type}
                  type="button"
                  onClick={() => setPreferredTheme(theme.type)}
                  className={cn(
                    'flex-1 p-2 rounded-md border transition-all duration-200 text-center',
                    preferredTheme === theme.type
                      ? 'border-neon-blue/50 bg-neon-blue/10'
                      : 'border-white/20 bg-surface-dark/30 hover:border-white/30'
                  )}
                >
                  <div className="text-lg mb-1">{theme.emoji}</div>
                  <div className="text-xs text-text-primary-dark">{theme.label}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Options */}
          <div className="space-y-3">
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={adaptToLight}
                onChange={(e) => setAdaptToLight(e.target.checked)}
                className="rounded border-white/20 bg-surface-dark/50 text-neon-blue focus:ring-neon-blue/50"
              />
              <span className="text-sm text-text-primary-dark">Adapt to ambient light</span>
            </label>

            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={isPublic}
                onChange={(e) => setIsPublic(e.target.checked)}
                className="rounded border-white/20 bg-surface-dark/50 text-neon-blue focus:ring-neon-blue/50"
              />
              <span className="text-sm text-text-primary-dark">Make public</span>
            </label>
          </div>

          {/* Location Info */}
          {userLocation && (
            <div className="p-3 rounded-md bg-surface-dark/30 border border-white/10">
              <div className="flex items-center gap-2 text-sm text-text-primary-dark/70">
                <MapPin size={14} />
                <span>Will be placed at your current location</span>
              </div>
            </div>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={!statueName.trim() || !description.trim()}
            className={cn(
              'w-full flex items-center justify-center gap-2 py-3 px-4 rounded-md font-medium transition-all duration-200',
              'bg-neon-blue/20 text-neon-blue border border-neon-blue/40',
              'hover:bg-neon-blue/30 disabled:opacity-50 disabled:cursor-not-allowed'
            )}
          >
            <Save size={16} />
            Create Statue
          </button>
        </form>
      </div>
    </div>
  );
}
