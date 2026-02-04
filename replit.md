# ANDRUM

A breathing space inside your workday.

## Overview

ANDRUM is a mobile companion app that quietly supports people through the natural rhythm of a workday. It provides embodied practices using breath, posture, gentle movement, and awareness — before meetings, after heavy conversations, during long focus sessions, and when it's time to stop.

**Not productivity. Not therapy. Not motivation. Just space.**

## Tech Stack

- **Frontend:** React Native with Expo SDK 54
- **Backend:** Express.js with TypeScript (includes ASP.NET migration comments)
- **Database:** PostgreSQL with Drizzle ORM
- **Navigation:** React Navigation 7 with bottom tabs
- **Styling:** Custom theme with warm earth tones (design_guidelines.md)

## Project Structure

```
client/
├── App.tsx                 # Main app with font loading and providers
├── components/             # Reusable UI components
│   ├── Card.tsx
│   ├── StatusCard.tsx
│   ├── PrimaryActionButton.tsx
│   ├── QuickAccessCard.tsx
│   ├── SituationCard.tsx
│   ├── SoundCard.tsx
│   ├── PhraseCard.tsx
│   ├── CategorySection.tsx
│   ├── LanguageToggle.tsx
│   └── ...
├── constants/theme.ts      # Colors, spacing, typography
├── data/                   # Static content data
│   ├── practices.ts        # 15 embodied practices
│   ├── situations.ts       # 21 workplace situations
│   ├── soundscapes.ts      # 5 soundscape categories
│   └── phrases.ts          # 20 boundary phrases (EN/SV)
├── hooks/                  # Custom React hooks
│   └── useWorkdayStatus.ts # Time-based companion mode
├── navigation/             # React Navigation setup
├── screens/                # App screens
│   ├── HomeScreen.tsx
│   ├── SituationsScreen.tsx
│   ├── SoundScreen.tsx
│   ├── PhrasesScreen.tsx
│   ├── PracticeScreen.tsx
│   ├── SoundPlayerScreen.tsx
│   ├── HistoryScreen.tsx
│   └── SettingsScreen.tsx
└── types/index.ts          # TypeScript type definitions

server/
├── index.ts                # Express server setup
├── routes.ts               # API endpoints with ASP.NET migration comments
├── storage.ts              # Database operations
├── db.ts                   # Drizzle database connection
└── github.ts               # GitHub integration

shared/
└── schema.ts               # Drizzle database schema
```

## Key Features

### 1. Companion Mode (Home)
- Automatically detects time of day (Morning, Focus, Lunch, Afternoon, End of Day)
- Shows contextual primary action based on workday phase
- Quick access to Situations, Sound, and Phrases

### 2. Situations
6 categories with 21 workplace scenarios:
- **Social:** Fika, Meetings, Presenting, Entering a Room
- **Regulation:** Overstimulated, Anxious, Frozen, Wired/Tired
- **Boosting:** Before Meeting, Before Delivery, Before Confrontation
- **Soothing:** After Heady Meeting, After High Mental Load, After Angry Customer
- **Resetting:** Boundary Crossed, Aggressive Coworker, Space Invaded
- **Sovereignty:** Posture Check, Body Scan, Space Awareness

### 3. Sound & Movement
5 soundscape categories with movement cues:
- Release / Discharge
- Soothe / Downshift
- Ground / Contain
- Activate / Prepare
- Neutral Focus

*Audio placeholder tags included — replace with your own soundscapes.*

### 4. Phrase Bank
Boundary language in English and Swedish with 4 tone options:
- Categories: Asking for Time, Saying No, Setting Limits, Clarifying Expectations, Ending Conversations
- Tones: Neutral, Polite, Firm, Minimal
- Copy-to-clipboard functionality

## API Endpoints

```
GET  /api/users/:id                    # Get user settings
POST /api/users                        # Create new user
PUT  /api/users/:id                    # Update user settings
GET  /api/users/:userId/history        # Get practice history
GET  /api/users/:userId/history/today/count  # Get today's practice count
POST /api/history                      # Log completed practice
GET  /api/health                       # Health check
```

## Database Schema

- **users:** Work schedule settings, language preference, companion mode settings
- **practice_history:** Log of completed practices with timestamps

## Design Philosophy

- **Grounded, not hyped** — Warm earth tones, not clinical white
- **Supportive, not invasive** — Suggestions, never nagging
- **Calm, not passive** — Active practices, not just relaxation
- **Human, not corporate** — Simple language, no jargon
- **Private by design** — No feeds, no sharing, no pressure

## Running the App

- **Backend:** Port 5000 (Express server)
- **Frontend:** Port 8081 (Expo dev server)
- Scan QR code with Expo Go to test on mobile device

## GitHub Repository

https://github.com/Ashutosh-Svea/andrum

## ASP.NET Migration

All backend code includes detailed comments mapping Express.js patterns to ASP.NET equivalents:
- Routes → Controllers with [HttpGet], [HttpPost] attributes
- Storage class → Service class with Entity Framework
- Drizzle schema → Entity Framework models with DataAnnotations
