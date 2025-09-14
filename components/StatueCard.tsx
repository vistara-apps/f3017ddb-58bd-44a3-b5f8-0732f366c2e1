'use client';

import { cn, formatTimeAgo, getMaterialColor } from '../lib/utils';
import { StatueCardProps } from '../lib/types';
import { Eye, Heart, MapPin } from 'lucide-react';

export function StatueCard({ 
  statue, 
  variant = 'default', 
  onViewInAR, 
  onLike 
}: StatueCardProps) {
  const isCompact = variant === 'compact';

  return (
    <div className={cn(
      'glass-morphism rounded-lg overflow-hidden transition-all duration-200 hover:shadow-card-dark',
      'border border-white/10 hover:border-neon-blue/30',
      isCompact ? 'p-3' : 'p-4'
    )}>
      {/* Statue Preview */}
      <div className={cn(
        'rounded-md mb-3 flex items-center justify-center relative overflow-hidden',
        'bg-gradient-to-br from-surface-dark/50 to-surface-dark/20',
        isCompact ? 'h-24' : 'h-32'
      )}>
        <div className={cn(
          'text-4xl animate-float',
          getMaterialColor(statue.themeSettings.materialType),
          statue.themeSettings.materialType === 'neon' && 'animate-glow'
        )}>
          🗿
        </div>
        
        {/* Material Type Badge */}
        <div className="absolute top-2 right-2">
          <span className={cn(
            'px-2 py-1 rounded-full text-xs font-medium',
            'bg-black/50 backdrop-blur-sm',
            getMaterialColor(statue.themeSettings.materialType)
          )}>
            {statue.themeSettings.materialType}
          </span>
        </div>
      </div>

      {/* Statue Info */}
      <div className="space-y-2">
        <div>
          <h3 className={cn(
            'font-semibold text-text-primary-dark',
            isCompact ? 'text-sm' : 'text-base'
          )}>
            {statue.name}
          </h3>
          <p className={cn(
            'text-text-primary-dark/70 line-clamp-2',
            isCompact ? 'text-xs' : 'text-sm'
          )}>
            {statue.description}
          </p>
        </div>

        {/* Metadata */}
        <div className="flex items-center justify-between text-xs text-text-primary-dark/60">
          <div className="flex items-center gap-1">
            <MapPin size={12} />
            <span>0.5km away</span>
          </div>
          <span>{formatTimeAgo(statue.creationTimestamp)}</span>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 pt-2">
          <button
            onClick={() => onViewInAR?.(statue)}
            className={cn(
              'flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-md',
              'bg-neon-blue/20 text-neon-blue border border-neon-blue/40',
              'hover:bg-neon-blue/30 transition-colors',
              isCompact ? 'text-xs' : 'text-sm'
            )}
          >
            <Eye size={14} />
            View in AR
          </button>
          
          <button
            onClick={() => onLike?.(statue.statueId)}
            className={cn(
              'p-2 rounded-md text-text-primary-dark/70',
              'hover:text-neon-pink hover:bg-neon-pink/20 transition-colors'
            )}
          >
            <Heart size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
