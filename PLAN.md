# Plan: rn-run-tracker-app

## Status: ✅ COMPLETED

## 1. Information Gathered

### Project Overview
- **Project Name**: rn-run-tracker-app
- **Type**: React Native Mobile App (Expo)
- **Core Functionality**: A running session tracker app that allows users to log their runs with location, distance, time of day, and photos. Data is stored in Supabase.
- **Target Users**: Thai-speaking runners who want to track their running activities

### Tech Stack Analysis
- **Framework**: React Native with Expo (TypeScript)
- **Navigation**: Expo Router (file-based routing)
- **Database**: Supabase (PostgreSQL)
- **Storage**: Supabase Storage (for run images)
- **Styling**: NativeWind (Tailwind CSS for React Native)

### Database Schema
Table: `runs`
- `id` (uuid) - Primary key
- `location` (text) - Location name
- `distance` (numeric) - Run distance
- `time_of_day` (text) - Time of day (เช้า/เย็น)
- `run_date` (date) - Date of the run
- `image_url` (text) - URL to uploaded image

### Storage
- Bucket name: 'run_bk'
- Used for storing run photos

### Screen Requirements
1. **app/index.tsx (Splash Screen)**
   - "Run Tracker" logo
   - Loading spinner
   - Thai text: "วิ่งเพื่อสุขภาพ" (Run for health)
   - Auto-navigate to run screen after loading

2. **app/run.tsx (Main List)**
   - List of running records from Supabase
   - Each item shows: thumbnail image, location name, date, distance
   - Floating Action Button (FAB) '+' to navigate to add screen
   - Click item to navigate to details screen

3. **app/add.tsx (Add New Run)**
   - Form inputs: Location (text), Distance (numeric), Time of Day (selection: เช้า/เย็น)
   - Image Picker to upload photo to Supabase Storage
   - "บันทึกข้อมูล" button to save to database

4. **app/[id].tsx (Details Screen)**
   - Full details: Large image, location, distance, time of day
   - "ลบรายการนี้" button to delete record

## 2. Plan: Detailed Code Update Plan

### Phase 1: Project Configuration Files
1. **package.json** - Dependencies including expo, expo-router, supabase, nativewind, etc.
2. **app.json** - Expo configuration with proper scheme and plugins
3. **tsconfig.json** - TypeScript configuration
4. **babel.config.js** - Babel with nativewind plugin
5. **tailwind.config.js** - Tailwind/NativeWind configuration
6. **metro.config.js** - Metro bundler config

### Phase 2: Core Configuration
1. **supabase.ts** - Supabase client configuration with environment variables
2. **types/index.ts** - TypeScript interfaces for Run data

### Phase 3: App Layout and Navigation
1. **app/_layout.tsx** - Root layout with navigation and providers

### Phase 4: Screens Implementation
1. **app/index.tsx** - Splash screen with loading and navigation
2. **app/run.tsx** - Main list screen with FAB and navigation
3. **app/add.tsx** - Add new run form with image picker
4. **app/[id].tsx** - Details screen with delete functionality

## 3. Dependent Files to be Created

All files need to be created as this is a new project:
- Configuration files: package.json, app.json, tsconfig.json, babel.config.js, tailwind.config.js, metro.config.js
- Core files: supabase.ts, types/index.ts
- Layout: app/_layout.tsx
- Screens: app/index.tsx, app/run.tsx, app/add.tsx, app/[id].tsx

## 4. Followup Steps

After creating all files:
1. Install dependencies: `npm install`
2. Start the development server: `npx expo start`
3. Test the app functionality

## 5. Environment Variables Needed

Create a .env file with:
```
EXPO_PUBLIC_SUPABASE_URL=your_supabase_url
EXPO_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

