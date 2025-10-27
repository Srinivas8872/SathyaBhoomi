# Firestore Integration Setup Guide

## Overview
Sathya Bhoomi uses Firebase Firestore to store user data and land measurements. This guide will help you set up Firestore for your project.

## Step 1: Create a Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Create a new project"
3. Enter project name: `sathya-bhoomi` (or your preferred name)
4. Accept the terms and click "Create project"
5. Wait for the project to be created

## Step 2: Enable Firestore Database

1. In Firebase Console, go to **Build** → **Firestore Database**
2. Click **Create Database**
3. Choose **Start in production mode**
4. Select your preferred region (closest to your users)
5. Click **Create**

## Step 3: Enable Authentication

1. Go to **Build** → **Authentication**
2. Click **Get Started**
3. Click **Email/Password** provider
4. Enable it and click **Save**

## Step 4: Get Your Firebase Config

1. Go to **Project Settings** (gear icon)
2. Scroll to **Your apps** section
3. Click the web app (</> icon)
4. Copy your Firebase config

Your config should look like:
\`\`\`javascript
{
  apiKey: "YOUR_API_KEY",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
}
\`\`\`

## Step 5: Add Environment Variables

### For Local Development (.env.local):
\`\`\`
NEXT_PUBLIC_FIREBASE_API_KEY=YOUR_API_KEY
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=YOUR_SENDER_ID
NEXT_PUBLIC_FIREBASE_APP_ID=YOUR_APP_ID
\`\`\`

### For Vercel Deployment:
1. Go to your Vercel project settings
2. Navigate to **Environment Variables**
3. Add each variable from above
4. Make sure they're available for all environments (Production, Preview, Development)
5. Redeploy your project

## Step 6: Set Up Firestore Security Rules

1. In Firebase Console, go to **Firestore Database** → **Rules**
2. Replace the default rules with:

\`\`\`javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users collection - only users can read/write their own data
    match /users/{userId} {
      allow read, write: if request.auth.uid == userId;
    }
    
    // Measurements collection - users can only access their own measurements
    match /measurements/{measurementId} {
      allow read, write: if request.auth.uid == resource.data.userId;
      allow create: if request.auth.uid == request.resource.data.userId;
    }
  }
}
\`\`\`

3. Click **Publish**

## Step 7: Test the Integration

1. Start your development server: `npm run dev`
2. Go to `http://localhost:3000`
3. Sign up with a test account
4. Go to Dashboard
5. Create a measurement using GPS or Map mode
6. Click "Save to Database"
7. Check Firebase Console → Firestore to verify data is saved

## Database Schema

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
    - name: string
    - area: number
    - unit: string (acres, hectares, guntas, sqMeters)
    - coordinates: array
    - date: string
    - mode: string (gps or map)
    - userId: string
    - createdAt: timestamp
    - updatedAt: timestamp
\`\`\`

## Troubleshooting

### "Client is offline" Error
- Check that environment variables are correctly set
- Verify Firebase project is active
- Check browser console for specific errors
- Ensure Firestore Database is enabled

### "Permission denied" Error
- Verify security rules are correctly set
- Check that user is authenticated
- Ensure userId matches in the rules

### Measurements not saving
- Check browser console for errors
- Verify user is logged in
- Ensure measurement has at least 3 points
- Check Firestore quota limits

## Support
For more help, visit:
- [Firebase Documentation](https://firebase.google.com/docs)
- [Firestore Security Rules](https://firebase.google.com/docs/firestore/security/start)
