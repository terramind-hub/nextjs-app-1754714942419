# Fitness Tracker App

A comprehensive fitness tracking application built with Next.js and shadcn/ui components.

## Features

- 📊 Dashboard with fitness metrics overview
- 🏋️ Workout tracking and logging functionality
- 📚 Exercise library with different categories
- 📈 Progress tracking with charts and statistics
- 🎯 Goal setting and achievement tracking
- 👤 User profile and settings
- 📱 Responsive design for mobile and desktop

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Styling**: Tailwind CSS
- **Components**: shadcn/ui
- **Icons**: Lucide React
- **Theme**: next-themes for dark/light mode
- **TypeScript**: Full type safety

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the development server:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
├── app/                 # Next.js app router pages
├── components/          # React components
│   ├── ui/             # shadcn/ui components
│   └── ...             # Custom components
├── lib/                # Utility functions and data
├── types/              # TypeScript type definitions
└── hooks/              # Custom React hooks
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Features Overview

### Dashboard
- Quick overview of fitness metrics
- Recent workouts and achievements
- Weekly goals progress

### Workouts
- Create and manage workout routines
- Track exercises with sets, reps, and weights
- Timer functionality for workout sessions

### Exercise Library
- Comprehensive exercise database
- Filter by category, difficulty, and equipment
- Detailed exercise instructions

### Progress Tracking
- Visual charts and statistics
- Body measurements tracking
- Performance metrics over time

### Goals
- Set and track fitness goals
- Milestone tracking
- Achievement system

### Profile
- User preferences and settings
- Privacy controls
- Notification settings
