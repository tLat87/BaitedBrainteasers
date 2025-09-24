# Baited Fishin' Brainteasers 🎣

A fishing-world puzzle game that pairs calm focus with quick sessions. Cast into short trips of riddles and surface each answer letter by letter.

## Game Features

### Main Game Mode
- **Riddle Solving**: Early stages start with three riddles per level
- **Progressive Difficulty**: Every two levels, another riddle is added
- **Fair Hints**: Reveal a single random letter or unveil the entire word
- **Point System**: Clear levels to receive points and unlock backgrounds

### Arcade Mode
- **Assignment Chain**: Catch assigned fish without mistakes
- **Progressive Challenges**: Complete one assignment to get the next
- **Quick Sessions**: Perfect for short gaming sessions

### Customization
- **Background Themes**: Unlock new underwater backgrounds
- **Settings**: Customize audio, notifications, and haptic feedback
- **Progress Tracking**: Save your progress and achievements

## Screens

1. **Loader Screen** - App initialization with animated logo
2. **Onboarding** - Introduction to game features
3. **Home Screen** - Main menu with navigation to different modes
4. **Levels Screen** - Level selection with progression tracking
5. **Riddle Game** - Interactive riddle solving with keyboard input
6. **Arcade Mode** - Assignment selection and game mode
7. **Arcade Game** - Fishing gameplay with fish catching mechanics
8. **Shop Screen** - Background selection and purchase system
9. **Settings Screen** - Game configuration and preferences
10. **About Screen** - Game information and credits

## Technical Features

- **React Native** with TypeScript
- **Navigation** using React Navigation
- **State Management** with Context API
- **Local Storage** with AsyncStorage
- **Responsive Design** for different screen sizes
- **Underwater Theme** with gradient backgrounds and marine elements

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- React Native CLI
- Android Studio (for Android development)
- Xcode (for iOS development)

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. For iOS:
   ```bash
   cd ios && pod install && cd ..
   ```

4. Run the application:
   ```bash
   # For Android
   npm run android
   
   # For iOS
   npm run ios
   ```

## Project Structure

```
src/
├── navigation/          # Navigation configuration
├── screens/            # All game screens
├── context/           # Game state management
├── utils/             # Game data and storage utilities
└── components/        # Reusable components (if needed)
```

## Game Data

The game includes:
- 10+ fishing and ocean-themed riddles
- Multiple fish types for arcade mode
- 5+ unlockable background themes
- Progressive level system
- Point-based progression

## Customization

### Adding New Riddles
Edit `src/utils/gameData.ts` to add new riddles to the `RIDDLES` array.

### Adding New Backgrounds
Add new background objects to the `BACKGROUNDS` array in `src/utils/gameData.ts`.

### Modifying Game Settings
Update `GAME_CONFIG` in `src/utils/gameData.ts` to adjust game parameters.

## Available Scripts

- `npm start` - Start the Metro bundler
- `npm run android` - Run on Android device/emulator
- `npm run ios` - Run on iOS device/simulator
- `npm test` - Run tests
- `npm run lint` - Run ESLint

## Image Placeholders

The app uses placeholder paths for images. Replace these with actual image paths:
- `PLACEHOLDER_LOGO_PATH`
- `PLACEHOLDER_ONBOARDING_*_PATH`
- `PLACEHOLDER_*_BACKGROUND_PATH`
- `PLACEHOLDER_CHARACTER_PATH`
- And other placeholder paths throughout the code

## Troubleshooting

If you're having issues getting the above steps to work, see the [React Native Troubleshooting](https://reactnative.dev/docs/troubleshooting) page.

## Learn More

To learn more about React Native, take a look at the following resources:

- [React Native Website](https://reactnative.dev) - learn more about React Native.
- [Getting Started](https://reactnative.dev/docs/environment-setup) - an **overview** of React Native and how setup your environment.
- [Learn the Basics](https://reactnative.dev/docs/getting-started) - a **guided tour** of the React Native **basics**.

## License

© 2024 Baited Fishin' Brainteasers. All rights reserved.