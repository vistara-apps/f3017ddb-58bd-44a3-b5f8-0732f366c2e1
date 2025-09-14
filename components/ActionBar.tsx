'use client';

import { cn } from '../lib/utils';
import { ActionBarProps, ViewMode } from '../lib/types';
import { Search, Camera, Plus, Map } from 'lucide-react';

export function ActionBar({ 
  currentMode, 
  onModeChange, 
  onCreateStatue, 
  variant = 'default' 
}: ActionBarProps) {
  const isTransparent = variant === 'transparent';

  const buttons = [
    {
      id: 'discover' as ViewMode,
      icon: Search,
      label: 'Discover',
      active: currentMode === 'discover'
    },
    {
      id: 'ar' as ViewMode,
      icon: Camera,
      label: 'AR View',
      active: currentMode === 'ar'
    },
    {
      id: 'create' as ViewMode,
      icon: Plus,
      label: 'Create',
      active: currentMode === 'create',
      special: true
    }
  ];

  return (
    <div className={cn(
      'fixed bottom-0 left-0 right-0 p-4',
      isTransparent ? 'bg-transparent' : 'glass-morphism border-t border-neon-blue/20'
    )}>
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center justify-center gap-2">
          {buttons.map((button) => {
            const Icon = button.icon;
            const isActive = button.active;
            const isSpecial = button.special;

            return (
              <button
                key={button.id}
                onClick={() => {
                  if (button.id === 'create') {
                    onCreateStatue();
                  } else {
                    onModeChange(button.id);
                  }
                }}
                className={cn(
                  'flex flex-col items-center justify-center p-3 rounded-lg transition-all duration-200',
                  'min-w-[80px] h-16',
                  isActive && !isSpecial && 'bg-neon-blue/20 text-neon-blue border border-neon-blue/40',
                  !isActive && !isSpecial && 'text-text-primary-dark/70 hover:text-text-primary-dark hover:bg-surface-dark/50',
                  isSpecial && 'bg-neon-pink/20 text-neon-pink border border-neon-pink/40 hover:bg-neon-pink/30',
                  isActive && 'shadow-neon'
                )}
              >
                <Icon size={20} className="mb-1" />
                <span className="text-xs font-medium">{button.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
