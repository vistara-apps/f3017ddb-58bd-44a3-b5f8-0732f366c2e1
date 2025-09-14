'use client';

import { cn } from '../lib/utils';

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  color?: 'blue' | 'pink' | 'purple' | 'white';
  className?: string;
}

export function LoadingSpinner({
  size = 'md',
  color = 'blue',
  className
}: LoadingSpinnerProps) {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-8 h-8',
    lg: 'w-12 h-12'
  };

  const colorClasses = {
    blue: 'border-neon-blue',
    pink: 'border-neon-pink',
    purple: 'border-neon-purple',
    white: 'border-white'
  };

  return (
    <div
      className={cn(
        'border-4 border-t-transparent rounded-full animate-spin',
        sizeClasses[size],
        colorClasses[color],
        className
      )}
    />
  );
}

interface LoadingScreenProps {
  message?: string;
  className?: string;
}

export function LoadingScreen({
  message = 'Loading...',
  className
}: LoadingScreenProps) {
  return (
    <div className={cn(
      'min-h-screen flex items-center justify-center cyberpunk-bg',
      className
    )}>
      <div className="text-center">
        <LoadingSpinner size="lg" className="mx-auto mb-4" />
        <p className="text-white text-lg">{message}</p>
      </div>
    </div>
  );
}

