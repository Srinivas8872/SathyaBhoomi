# Sathya Bhoomi - Complete Setup Guide

## Project Overview

Sathya Bhoomi is a comprehensive land measurement application that helps farmers accurately measure their farmland using GPS technology and interactive mapping. The application is fully integrated with Firebase Firestore for data persistence.

## Technology Stack

- **Frontend**: Next.js 15.5.4 with React 19.1.0
- **Database**: Firebase Firestore
- **Authentication**: Firebase Authentication
- **Styling**: Tailwind CSS v4 with OKLCH color system
- **Maps**: Leaflet.js
- **Export**: PDF, PNG, JPEG, CSV support

## Features Implemented

### Core Features
- ✅ User Authentication (Email/Password)
- ✅ GPS Walk Mode - Real-time GPS tracking for field boundaries
- ✅ Map Draw Mode - Interactive canvas drawing with Leaflet preview
- ✅ Measurement Calculations - Automatic area calculation in multiple units
- ✅ Firestore Integration - Save and retrieve measurements
- ✅ Dashboard - View all saved measurements
- ✅ Export Options - PDF, PNG, JPEG, CSV formats
- ✅ Multi-language Support - English, Telugu, Tamil, Kannada, Malayalam
- ✅ Dark Mode Support - Full dark mode implementation
- ✅ Mobile Responsive - Optimized for all screen sizes
- ✅ Bottom Navigation - Mobile-friendly navigation

### Measurement Units Supported
- Acres
- Hectares
- Guntas (Indian unit)
- Square Meters

## Quick Start

### 1. Prerequisites
- Node.js 18+ installed
- Firebase account (free tier available)
- Modern web browser with geolocation support

### 2. Firebase Setup

#### Create Firebase Project
1. Visit [Firebase Console](https://console.firebase.google.com/)
2. Click "Create a new project"
3. Enter project name: `sathya-bhoomi`
4. Accept terms and create

#### Enable Firestore
1. Go to **Build** → **Firestore Database**
2. Click **Create Database**
3. Select **Production mode**
4. Choose your region
5. Click **Create**

#### Enable Authentication
1. Go to **Build** → **Authentication**
2. Click **Get Started**
3. Enable **Email/Password** provider
4. Click **Save**

#### Get Firebase Config
1. Go to **Project Settings** (⚙️ icon)
2. Scroll to **Your apps**
3. Click the web app icon (</>)
4. Copy the Firebase config

### 3. Environment Variables

Create `.env.local` file in project root:

\`\`\`env
NEXT_PUBLIC_FIREBASE_API_KEY=YOUR_API_KEY
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=YOUR_SENDER_ID
NEXT_PUBLIC_FIREBASE_APP_ID=YOUR_APP_ID
\`\`\`

### 4. Firestore Security Rules

In Firebase Console, go to **Firestore Database** → **Rules** and paste:

\`\`\`javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read, write: if request.auth.uid == userId;
    }
    
    match /measurements/{measurementId} {
      allow read, write: if request.auth.uid == resource.data.userId;
      allow create: if request.auth.uid == request.resource.data.userId;
    }
  }
}
\`\`\`

Click **Publish**.

### 5. Install Dependencies

\`\`\`bash
npm install
\`\`\`

### 6. Run Development Server

\`\`\`bash
npm run dev
\`\`\`

Visit `http://localhost:3000`

## Usage Guide

### Creating an Account
1. Click "Sign Up" on the home page
2. Enter your name, email, and password
3. Accept terms and create account
4. You'll be redirected to the dashboard

### Measuring Land - GPS Mode
1. Go to Dashboard → "GPS Walk Mode"
2. Click "Start Tracking"
3. Walk around your field boundary
4. GPS will record your path
5. Minimum 3 points required
6. Area calculates automatically
7. Enter measurement name
8. Click "Save to Database"

### Measuring Land - Map Mode
1. Go to Dashboard → "Map Draw Mode"
2. Click on the canvas to add boundary points
3. Minimum 3 points required
4. Area calculates automatically
5. Enter measurement name
6. Click "Save to Database"

### Viewing Measurements
1. Go to Dashboard
2. All your measurements appear in a table
3. View, download, or delete measurements
4. Statistics show total measurements by mode

### Exporting Results
After creating a measurement, you can export as:
- PDF Report
- PNG Image
- JPEG Image
- CSV Data

## Database Schema

### Users Collection
\`\`\`
users/{userId}
├── name: string
├── email: string
├── createdAt: timestamp
└── measurements: array
\`\`\`

### Measurements Collection
\`\`\`
measurements/{measurementId}
├── name: string
├── area: number
├── unit: string
├── coordinates: array
├── date: string
├── mode: string (gps|map)
├── userId: string
├── createdAt: timestamp
└── updatedAt: timestamp
\`\`\`

## Deployment to Vercel

### 1. Push to GitHub
\`\`\`bash
git add .
git commit -m "Initial commit"
git push origin main
\`\`\`

### 2. Connect to Vercel
1. Visit [Vercel](https://vercel.com)
2. Click "New Project"
3. Import your GitHub repository
4. Click "Import"

### 3. Add Environment Variables
1. Go to **Settings** → **Environment Variables**
2. Add all Firebase environment variables
3. Make sure they're available for all environments
4. Click **Save**

### 4. Deploy
1. Click **Deploy**
2. Wait for deployment to complete
3. Your app is now live!

## Troubleshooting

### "Client is offline" Error
- Verify environment variables are set correctly
- Check Firebase project is active
- Ensure Firestore Database is enabled
- Check browser console for specific errors

### GPS Not Working
- Enable location permissions in browser
- Use HTTPS (required for geolocation)
- Ensure you're in an area with GPS signal
- Try using Map Mode instead

### Measurements Not Saving
- Verify user is logged in
- Check Firestore security rules
- Ensure measurement has at least 3 points
- Check browser console for errors

### Dark Mode Issues
- Clear browser cache
- Check theme provider is initialized
- Verify CSS variables are defined

## Performance Tips

1. **GPS Accuracy**: Walk slowly around boundaries for better accuracy
2. **Map Mode**: Use more points for complex boundaries
3. **Export**: Large measurements may take time to export
4. **Mobile**: Use WiFi for faster performance

## Security

- All user data is protected by Firestore security rules
- Passwords are encrypted by Firebase Authentication
- Only authenticated users can access their measurements
- HTTPS is enforced in production

## Support & Documentation

- [Firebase Documentation](https://firebase.google.com/docs)
- [Next.js Documentation](https://nextjs.org/docs)
- [Firestore Security Rules](https://firebase.google.com/docs/firestore/security/start)
- [Leaflet Documentation](https://leafletjs.com/)

## License

This project is open source and available under the MIT License.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

**Last Updated**: October 2025
**Version**: 1.0.0
