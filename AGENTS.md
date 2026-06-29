# Bouldering App

React Native (Expo) bouldering grade tracker built with WatermelonDB and d3 charting.

## Getting Started

```bash
cd /Users/ba_nal/Documents/GitHub/bouldering-app
npx expo start        # Start dev server
npx expo start --ios  # iOS simulator
npx expo start --android  # Android emulator
```

## Project Structure

```
src/
  models/        WatermelonDB schema + classes (Boulder, Session, Gym)
  stores/        Zustand state (session store, settings)
  services/      Business logic (grade conversion)
  screens/
    logger/      Grade logger screen (gesture-based grade selector)
    history/     Grade history chart + boulder list
    profile/     Stats, settings, grade preference
  components/    Shared UI components
  navigation/    React Navigation (bottom tabs)
  theme/         Design tokens (colors, spacing, typography, radius)
```

## Architecture

- **State:** Zustand for UI state (current session), WatermelonDB for persistence
- **Navigation:** React Navigation bottom tabs (Logger, History, Profile)
- **Data:** WatermelonDB SQLite (offline-first), Supabase sync in Phase 2
- **Charts:** react-native-svg with custom d3-based rendering
- **Grades:** V-scale primary (0-17), gym color mapping, Font scale deferred to Phase 2

## Design System

- Dark theme (#0D0D0D background, mint #6CDFC6 accent)
- System fonts (San Francisco iOS, Roboto Android)
- Touch targets: 44px minimum
- Grade value: 64px bold (centerpiece)
