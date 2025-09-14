export interface User {
  userId: string; // Farcaster FID
  username: string;
  profilePicUrl?: string;
}

export interface Coordinates {
  lat: number;
  lon: number;
  alt?: number;
}

export interface Statue {
  statueId: string;
  creatorUserId: string;
  name: string;
  description: string;
  modelUrl: string;
  coordinates: Coordinates;
  creationTimestamp: string;
  themeSettings: {
    adaptToLight: boolean;
    preferredTheme: 'light' | 'dark' | 'auto';
    materialType: 'marble' | 'bronze' | 'crystal' | 'neon';
  };
  isPublic: boolean;
}

export interface Location {
  locationId: string;
  name: string;
  coordinates: Coordinates;
}

export type ViewMode = 'discover' | 'ar' | 'create';

export interface StatueCardProps {
  statue: Statue;
  variant?: 'default' | 'compact';
  onViewInAR?: (statue: Statue) => void;
  onLike?: (statueId: string) => void;
}

export interface ARViewProps {
  statue: Statue;
  userLocation: Location | null;
  onClose: () => void;
}

export interface CreationPanelProps {
  isVisible: boolean;
  onCreateStatue: (statue: Omit<Statue, 'statueId' | 'creationTimestamp'>) => void;
  onClose: () => void;
  userLocation: Location | null;
  currentUser: User;
}

export interface DiscoveryFeedProps {
  statues: Statue[];
  variant?: 'grid' | 'list';
  onViewInAR: (statue: Statue) => void;
}

export interface ActionBarProps {
  currentMode: ViewMode;
  onModeChange: (mode: ViewMode) => void;
  onCreateStatue: () => void;
  variant?: 'default' | 'transparent';
}
