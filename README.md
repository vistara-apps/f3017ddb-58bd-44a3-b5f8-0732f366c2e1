# ChronoSculpt - AR Statue Placement MiniApp

A Base MiniApp for users to create, discover, and interact with persistent, location-based AR statues that adapt to their environment.

## Features

### Core Features
- **Geolocation AR Placement**: Place AR statues anchored to specific real-world coordinates
- **Dynamic Lighting/Theme Adjustment**: Statue visuals adapt to ambient light and user preferences
- **Content Creation Tools**: Intuitive tools for sculpting and customizing AR statues
- **Social Sharing & Discovery**: Share creations and discover statues from other users
- **Persistence**: User-created statues remain accessible at their designated locations

### Technical Features
- Next.js 15 with App Router
- Base MiniKit integration
- TypeScript for type safety
- Tailwind CSS with cyberpunk aesthetic
- Responsive mobile-first design
- Simulated AR experience (web-based)

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd chronosculpt
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env.local
```

Add your MiniKit API key:
```
NEXT_PUBLIC_MINIKIT_API_KEY=your_api_key_here
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
chronosculpt/
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Root layout with providers
│   ├── page.tsx           # Main application page
│   ├── loading.tsx        # Loading UI
│   ├── error.tsx          # Error boundary
│   ├── globals.css        # Global styles
│   ├── providers.tsx      # MiniKit provider setup
│   └── manifest.json      # MiniApp manifest
├── components/            # React components
│   ├── ActionBar.tsx      # Bottom navigation
│   ├── ARView.tsx         # AR viewing interface
│   ├── CreationPanel.tsx  # Statue creation form
│   ├── DiscoveryFeed.tsx  # Statue discovery grid/list
│   └── StatueCard.tsx     # Individual statue display
├── lib/                   # Utilities and types
│   ├── types.ts           # TypeScript type definitions
│   ├── utils.ts           # Utility functions
│   └── mockData.ts        # Mock data for development
└── public/                # Static assets
```

## Data Model

### User
- `userId`: Farcaster FID
- `username`: Display name
- `profilePicUrl`: Profile picture URL

### Statue
- `statueId`: Unique identifier
- `creatorUserId`: Creator's Farcaster FID
- `name`: Statue name
- `description`: Statue description
- `modelUrl`: 3D model URL
- `coordinates`: GPS coordinates (lat, lon, alt)
- `creationTimestamp`: Creation date
- `themeSettings`: Appearance preferences
- `isPublic`: Visibility setting

### Location
- `locationId`: Unique identifier
- `name`: Location name
- `coordinates`: GPS coordinates

## Design System

### Colors
- **Primary**: `hsl(220, 80%, 50%)` - Main brand color
- **Accent**: `hsl(30, 90%, 50%)` - Secondary accent
- **Neon Colors**: Blue, Pink, Purple, Green for cyberpunk aesthetic

### Typography
- **Display**: `text-3xl font-bold`
- **Headline**: `text-xl font-semibold`
- **Body**: `text-base font-normal`
- **Caption**: `text-sm font-light`

### Components
- **ActionBar**: Bottom navigation with mode switching
- **ARView**: Simulated AR viewing experience
- **StatueCard**: Statue display with metadata
- **CreationPanel**: Statue creation interface
- **DiscoveryFeed**: Grid/list view of statues

## User Flows

### Statue Creation
1. User opens ChronoSculpt MiniApp
2. Taps 'Create Statue'
3. Customizes statue using creation tools
4. Places statue at current location
5. Saves and shares creation

### Statue Discovery
1. User opens discovery feed
2. Browses nearby statues
3. Views statue details
4. Opens AR view to see statue in context

## Development

### Building for Production
```bash
npm run build
npm start
```

### Linting
```bash
npm run lint
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgments

- Built with Base MiniKit
- Inspired by cyberpunk aesthetics
- Uses Lucide React for icons
- Tailwind CSS for styling
