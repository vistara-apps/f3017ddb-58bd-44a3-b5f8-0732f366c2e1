# ChronoSculpt - AR Statue Placement App

A production-ready Base MiniApp for creating, discovering, and interacting with location-based AR statues that adapt to their environment.

## 🚀 Features

### Core Functionality
- **Geolocation AR Placement**: Place AR statues anchored to real-world GPS coordinates
- **Dynamic Theme Adaptation**: Statues adapt to ambient light and user theme preferences
- **Content Creation Tools**: Intuitive sculpting and customization interface
- **Social Discovery**: Browse and interact with statues created by others
- **Persistent Storage**: Statues remain accessible at their designated locations

### Technical Features
- **Base MiniApp Integration**: Full integration with Coinbase's MiniKit
- **Farcaster Identity**: User profiles linked to Farcaster FIDs
- **WebXR Support**: Modern AR capabilities with WebXR API
- **Responsive Design**: Optimized for mobile and desktop
- **Real-time Location**: GPS-based statue discovery and placement

## 🛠️ Technology Stack

- **Framework**: Next.js 15 with TypeScript
- **Styling**: Tailwind CSS with custom cyberpunk theme
- **AR**: WebXR API with ARKit/ARCore fallbacks
- **Blockchain**: Base network via MiniKit
- **Authentication**: Farcaster identity integration
- **Database**: RESTful API with in-memory storage (production-ready for database integration)

## 📁 Project Structure

```
chronosculpt/
├── app/
│   ├── api/
│   │   ├── statues/route.ts      # Statue CRUD operations
│   │   ├── users/route.ts        # User management
│   │   └── locations/route.ts    # Location services
│   ├── layout.tsx                # Root layout with providers
│   ├── page.tsx                  # Main application page
│   └── providers.tsx             # MiniKit provider setup
├── components/
│   ├── ActionBar.tsx             # Bottom navigation
│   ├── ARView.tsx                # AR statue viewer
│   ├── DiscoveryFeed.tsx         # Statue discovery grid/list
│   ├── StatueCard.tsx            # Individual statue display
│   └── CreationPanel.tsx         # Statue creation interface
├── lib/
│   ├── api.ts                    # API client utilities
│   ├── types.ts                  # TypeScript type definitions
│   ├── utils.ts                  # Utility functions
│   └── mockData.ts               # Development mock data
├── public/                       # Static assets
├── tailwind.config.js            # Tailwind configuration
├── next.config.mjs               # Next.js configuration
└── package.json                  # Dependencies and scripts
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn
- Base network wallet (for MiniApp functionality)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd chronosculpt
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Configure environment variables**
   ```bash
   cp .env.local.example .env.local
   ```

   Edit `.env.local` with your configuration:
   ```env
   NEXT_PUBLIC_MINIKIT_API_KEY=your_minikit_api_key_here
   NEXT_PUBLIC_API_URL=
   NEXT_PUBLIC_FARCASTER_HUB_URL=https://hub.farcaster.xyz
   ```

4. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🔧 Configuration

### Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `NEXT_PUBLIC_MINIKIT_API_KEY` | Coinbase MiniKit API key | Yes |
| `NEXT_PUBLIC_API_URL` | Base URL for API endpoints | No |
| `NEXT_PUBLIC_FARCASTER_HUB_URL` | Farcaster Hub URL | No |

### MiniKit Setup

1. Visit [Coinbase Developer Platform](https://www.coinbase.com/developer-platform)
2. Create a new MiniApp project
3. Copy the API key to your `.env.local` file
4. Configure your app's redirect URLs

## 📱 Usage

### For Users

1. **Connect Wallet**: Link your Base-compatible wallet
2. **Grant Location Access**: Allow GPS access for location-based features
3. **Discover Statues**: Browse nearby AR statues in the discovery feed
4. **Create Statue**: Use the creation panel to design and place new statues
5. **View in AR**: Tap any statue to experience it in augmented reality

### For Developers

#### Adding New Statue Types
```typescript
// In lib/types.ts
export type MaterialType = 'marble' | 'bronze' | 'crystal' | 'neon' | 'custom';

// Add new material to CreationPanel component
const materials = [
  // ... existing materials
  {
    type: 'custom' as const,
    label: 'Custom',
    emoji: '🎨',
    color: 'text-purple-400'
  }
];
```

#### Customizing Themes
```typescript
// In tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        neon: {
          // Add custom neon colors
          purple: '#9333ea',
          green: '#22c55e'
        }
      }
    }
  }
};
```

## 🔌 API Reference

### Statues API

#### GET /api/statues
Fetch statues with optional filtering.

**Query Parameters:**
- `userId` (string): Filter by creator user ID
- `lat`, `lon` (number): Location coordinates for proximity search
- `radius` (number): Search radius in kilometers

**Response:**
```json
{
  "success": true,
  "data": [...],
  "count": 4
}
```

#### POST /api/statues
Create a new statue.

**Request Body:**
```json
{
  "creatorUserId": "fid_12345",
  "name": "Neon Guardian",
  "description": "A cyberpunk sentinel",
  "coordinates": { "lat": 40.7128, "lon": -74.0060 },
  "themeSettings": {
    "adaptToLight": true,
    "preferredTheme": "dark",
    "materialType": "neon"
  },
  "isPublic": true
}
```

### Users API

#### GET /api/users
Fetch users with optional filtering.

#### POST /api/users
Create a new user profile.

### Locations API

#### GET /api/locations
Fetch locations with optional filtering.

## 🎨 Design System

### Color Palette
- **Primary**: `hsl(220, 80%, 50%)` - Electric blue
- **Accent**: `hsl(30, 90%, 50%)` - Golden yellow
- **Neon Colors**: Blue, Pink, Purple, Green
- **Background**: Dark cyberpunk gradient

### Typography
- **Display**: 3xl font-bold
- **Headline**: xl font-semibold
- **Body**: base font-normal
- **Caption**: sm font-light

### Components
- **Glass Morphism**: Backdrop blur with subtle borders
- **Neon Glow**: Animated text shadows and borders
- **Responsive Grid**: 12-column fluid layout
- **Cyberpunk Theme**: Dark mode with neon accents

## 🚀 Deployment

### Vercel Deployment

1. **Connect Repository**
   ```bash
   # Vercel will automatically detect Next.js
   vercel --prod
   ```

2. **Environment Variables**
   Set the same environment variables in Vercel dashboard

3. **Build Settings**
   - Build Command: `npm run build`
   - Output Directory: `.next`

### Base MiniApp Configuration

1. **Update MiniApp Manifest**
   ```json
   {
     "name": "ChronoSculpt",
     "description": "AR Statue Placement App",
     "url": "https://your-domain.com",
     "icon": "/icon.png"
   }
   ```

2. **Configure Farcaster Frames**
   - Set up frame actions in your MiniApp
   - Configure wallet interaction endpoints

## 🔧 Development

### Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
```

### Code Quality

- **TypeScript**: Strict type checking enabled
- **ESLint**: Next.js recommended rules
- **Prettier**: Code formatting (via ESLint)

### Testing

```bash
# Run tests (when implemented)
npm run test

# Run tests with coverage
npm run test:coverage
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- **Coinbase MiniKit**: For Base MiniApp framework
- **Farcaster**: For decentralized identity
- **WebXR**: For AR capabilities
- **Tailwind CSS**: For utility-first styling

## 📞 Support

For support and questions:
- Create an issue on GitHub
- Join our Discord community
- Check the documentation

---

**Made with ❤️ for the Base ecosystem**

