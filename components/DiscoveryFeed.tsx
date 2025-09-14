'use client';

import { cn } from '../lib/utils';
import { DiscoveryFeedProps } from '../lib/types';
import { StatueCard } from './StatueCard';

export function DiscoveryFeed({ 
  statues, 
  variant = 'grid', 
  onViewInAR 
}: DiscoveryFeedProps) {
  const isGrid = variant === 'grid';

  if (statues.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-6xl mb-4 opacity-50">🗿</div>
        <h3 className="text-lg font-semibold text-text-primary-dark mb-2">
          No statues found
        </h3>
        <p className="text-text-primary-dark/70">
          Be the first to create a statue in this area!
        </p>
      </div>
    );
  }

  return (
    <div className={cn(
      isGrid 
        ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4'
        : 'space-y-4'
    )}>
      {statues.map((statue) => (
        <StatueCard
          key={statue.statueId}
          statue={statue}
          variant={isGrid ? 'default' : 'compact'}
          onViewInAR={onViewInAR}
        />
      ))}
    </div>
  );
}
