# Sathya Bhoomi - Feature Documentation

## Core Features

### 1. GPS Walk Mode
- Real-time GPS tracking using browser's Geolocation API
- Displays current coordinates and accuracy
- Tracks distance covered
- Automatic area calculation
- Visual feedback with animated markers
- Support for multiple measurement units

### 2. Map Draw Mode
- Interactive canvas for drawing boundaries
- Leaflet.js map preview
- Point-by-point boundary definition
- Real-time area calculation
- Visual polygon rendering
- Point removal and editing

### 3. Measurements Management
- Save measurements to Firestore
- View measurement history
- Delete measurements
- Export measurements (PDF, PNG, JPEG, CSV)
- Measurement metadata (date, mode, area)

### 4. User Authentication
- Email/password registration
- Secure login
- Password validation
- User profile management
- Logout functionality

### 5. Internationalization
- English language support
- Telugu language support
- Language switcher in header
- Persistent language preference

### 6. Dark Mode
- Light/Dark theme toggle
- System preference detection
- Persistent theme preference
- Smooth theme transitions

### 7. Responsive Design
- Mobile-first approach
- Tablet optimization
- Desktop optimization
- Touch-friendly interface
- Accessible navigation

### 8. Accessibility
- WCAG 2.1 Level AA compliance
- Keyboard navigation
- Screen reader support
- High contrast mode support
- Reduced motion support

## Technical Stack

- **Frontend**: React 19, Next.js 15
- **Styling**: Tailwind CSS v4
- **Maps**: Leaflet.js with OpenStreetMap
- **Authentication**: Firebase Auth
- **Database**: Firestore
- **Language**: TypeScript
- **Fonts**: Poppins (headings), Lato (body)
- **Icons**: Lucide React

## API Integrations

### Firebase Services
- Authentication (Email/Password)
- Firestore Database
- User data storage
- Measurement storage

### External Services
- OpenStreetMap (via Leaflet)
- Geolocation API (browser)

## Data Models

### User
\`\`\`typescript
{
  uid: string
  name: string
  email: string
  createdAt: Date
  measurements: string[]
}
\`\`\`

### Measurement
\`\`\`typescript
{
  id: string
  userId: string
  name: string
  area: number
  unit: "acres" | "hectares" | "guntas" | "sqMeters"
  coordinates: Coordinate[]
  date: string
  mode: "gps" | "map"
  createdAt: Date
}
\`\`\`

### Coordinate
\`\`\`typescript
{
  lat: number
  lng: number
  accuracy: number
  timestamp: number
}
\`\`\`

## Calculation Methods

### Area Calculation
- Uses Shoelace formula for polygon area
- Converts pixel coordinates to real-world units
- Supports multiple unit conversions

### Unit Conversions
- 1 acre = 4046.86 sq. meters
- 1 hectare = 10,000 sq. meters
- 1 gunta = 101.17 sq. meters (Indian standard)

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance Metrics

- First Contentful Paint: < 2s
- Largest Contentful Paint: < 3s
- Cumulative Layout Shift: < 0.1
- Time to Interactive: < 3.5s

## Future Enhancements

- Offline mode with service workers
- Advanced analytics dashboard
- Measurement sharing and collaboration
- Satellite imagery integration
- Measurement history timeline
- Bulk export functionality
- Mobile app (React Native)
- Multi-language support expansion
