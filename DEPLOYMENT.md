# Sathya Bhoomi - Deployment Guide

## Prerequisites

Before deploying, ensure you have:

1. **Firebase Project Setup**
   - Create a Firebase project at https://console.firebase.google.com
   - Enable Authentication (Email/Password)
   - Enable Firestore Database
   - Copy your Firebase config credentials

2. **Environment Variables**
   Create a `.env.local` file in the root directory with:
   \`\`\`
   NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
   NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_auth_domain
   NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
   NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_storage_bucket
   NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
   NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
   \`\`\`

## Local Development

1. **Install Dependencies**
   \`\`\`bash
   npm install
   # or
   bun install
   \`\`\`

2. **Run Development Server**
   \`\`\`bash
   npm run dev
   # or
   bun dev
   \`\`\`

3. **Open in Browser**
   Navigate to `http://localhost:3000`

## Firebase Firestore Setup

Create the following collections in Firestore:

### Users Collection
\`\`\`
users/
  {userId}/
    - name: string
    - email: string
    - createdAt: timestamp
    - measurements: array
\`\`\`

### Measurements Collection
\`\`\`
measurements/
  {measurementId}/
    - userId: string
    - name: string
    - area: number
    - unit: string
    - coordinates: array
    - date: string
    - mode: "gps" | "map"
    - createdAt: timestamp
\`\`\`

## Deployment to Vercel

1. **Push to GitHub**
   \`\`\`bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   \`\`\`

2. **Connect to Vercel**
   - Go to https://vercel.com
   - Click "New Project"
   - Import your GitHub repository
   - Select the project

3. **Add Environment Variables**
   - In Vercel dashboard, go to Settings > Environment Variables
   - Add all Firebase credentials from `.env.local`

4. **Deploy**
   - Click "Deploy"
   - Wait for build to complete
   - Your app will be live at `your-project.vercel.app`

## Features Implemented

### Authentication
- Email/Password signup and login
- Firebase Authentication
- Protected routes
- User profile management

### Measurement Modes
- **GPS Walk Mode**: Real-time GPS tracking with Leaflet maps
- **Map Draw Mode**: Interactive canvas drawing with map preview

### Measurements
- Area calculation in multiple units (acres, hectares, guntas, sq. meters)
- Save measurements to Firestore
- View measurement history
- Delete measurements

### User Interface
- Responsive design (mobile-first)
- Dark mode support
- English/Telugu language support
- Smooth animations and transitions
- Accessibility features (WCAG 2.1 Level AA)

### Maps
- Leaflet.js with OpenStreetMap tiles (free, no API key required)
- Real-time coordinate display
- Polygon visualization
- Marker clustering

## Troubleshooting

### Build Errors
- Clear `.next` folder: `rm -rf .next`
- Reinstall dependencies: `rm -rf node_modules && npm install`
- Check environment variables are set correctly

### GPS Not Working
- Ensure HTTPS is enabled (required for geolocation)
- Check browser permissions for location access
- Test on a real device or use Chrome DevTools location simulation

### Maps Not Loading
- Check internet connection
- Verify Leaflet CDN is accessible
- Check browser console for errors

### Firebase Connection Issues
- Verify Firebase credentials in `.env.local`
- Check Firestore security rules allow read/write
- Ensure Firebase project is active

## Performance Optimization

- Images are optimized with Next.js Image component
- Code splitting for faster page loads
- Lazy loading for maps and heavy components
- CSS-in-JS for minimal bundle size

## Security

- Firebase Authentication for user management
- Firestore Security Rules protect user data
- HTTPS enforced on production
- Environment variables never exposed to client
- Input validation on all forms

## Support

For issues or questions:
1. Check the troubleshooting section above
2. Review Firebase documentation
3. Check Leaflet.js documentation
4. Open an issue on GitHub

## License

This project is open source and available under the MIT License.
