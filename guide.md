# GreenMark — Setup & Run Guide

## Overview

GreenMark is a React Native mobile application (iOS & Android) for tokenized carbon credit trading on the Stellar blockchain. This guide walks you through getting the app running from scratch.

---

## Prerequisites

Before you start, ensure you have the following installed:

| Tool | Version | Purpose |
|------|---------|---------|
| Node.js | ≥ 18.x | JavaScript runtime |
| npm | ≥ 9.x | Package manager |
| Watchman | Latest | File watching (macOS) |
| Xcode | ≥ 15 | iOS builds (macOS only) |
| Android Studio | Latest | Android builds |
| JDK | 17 | Android compilation |
| CocoaPods | Latest | iOS dependency management |
| Ruby | 3.x | Required for CocoaPods |

### Check your environment
```bash
node --version      # Should be ≥ 18
npm --version       # Should be ≥ 9
java --version      # Should be ≥ 17
```

---

## Installation

### 1. Clone / Download the project

If you downloaded as a zip, extract it. Otherwise:
```bash
cd ~/Projects
# (copy or move the GreenMark folder here)
cd GreenMark
```

### 2. Install JavaScript dependencies

```bash
npm install
```

This installs all packages listed in `package.json` including React Native, navigation, animations, and UI libraries.

### 3. Install iOS dependencies (macOS only)

```bash
cd ios
pod install
cd ..
```

If you hit Ruby version issues:
```bash
gem install cocoapods
pod install
```

---

## Running on iOS (macOS only)

### Option A — Using the CLI

```bash
# Start Metro bundler (keep this terminal open)
npm start

# In a new terminal, run on iOS Simulator
npm run ios
```

To run on a specific simulator:
```bash
npx react-native run-ios --simulator="iPhone 15 Pro"
```

### Option B — Using Xcode

1. Open `ios/greenmark.xcworkspace` in Xcode
2. Select your target device/simulator from the dropdown
3. Press ▶ Run (Cmd+R)

### Physical iPhone

1. Connect your iPhone via USB
2. Trust the computer on your iPhone
3. In Xcode, select your iPhone as the target
4. Set up a signing certificate under **Signing & Capabilities**
5. Press Run

---

## Running on Android

### 1. Set up Android SDK

In Android Studio:
- Open **SDK Manager** → install Android 13 (API 33) or higher
- Open **AVD Manager** → create an emulator (Pixel 7 recommended)

### 2. Set environment variables

Add to `~/.zshrc` or `~/.bashrc`:
```bash
export ANDROID_HOME=$HOME/Library/Android/sdk          # macOS
# export ANDROID_HOME=$HOME/Android/Sdk               # Linux
export PATH=$PATH:$ANDROID_HOME/emulator
export PATH=$PATH:$ANDROID_HOME/platform-tools
```

Then reload:
```bash
source ~/.zshrc
```

### 3. Start an emulator

```bash
# List available emulators
emulator -list-avds

# Start one (replace AVD_NAME with yours)
emulator -avd AVD_NAME &
```

Or launch from Android Studio → AVD Manager → ▶

### 4. Run the app

```bash
# Terminal 1: Start Metro
npm start

# Terminal 2: Build and install on Android
npm run android
```

---

## Running the Web Preview

The `preview.html` file is a standalone interactive showcase of the app's UI — no setup needed.

```bash
# Simply open it in your browser:
open preview.html           # macOS
start preview.html          # Windows
xdg-open preview.html       # Linux
```

Or drag and drop `preview.html` into any browser window.

---

## Project Structure

```
GreenMark/
├── App.js                          # Entry point
├── package.json                    # Dependencies
├── babel.config.js                 # Babel transpiler config
├── metro.config.js                 # Metro bundler config
├── preview.html                    # Interactive UI showcase (no setup needed)
├── README.md                       # App documentation
├── guide.md                        # This file
│
└── src/
    ├── screens/
    │   ├── OnboardingScreen.js     # Splash / onboarding (3 slides)
    │   ├── HomeScreen.js           # Dashboard with wallet, chart, trending
    │   ├── MarketplaceScreen.js    # Browseable project listings
    │   ├── ProjectDetailScreen.js  # Detail view + Buy modal
    │   ├── PortfolioScreen.js      # Held credits + Retire modal
    │   ├── ProfileScreen.js        # User profile, plans, ESG reports
    │   └── NotificationsScreen.js  # Price alerts and reminders
    │
    ├── components/
    │   └── UI.js                   # Reusable: Button, Card, Badge, etc.
    │
    ├── navigation/
    │   └── AppNavigator.js         # Stack + Tab navigation
    │
    ├── context/
    │   └── AppContext.js           # Global state (wallet, portfolio, retire)
    │
    └── utils/
        ├── theme.js                # Design tokens (colors, spacing, fonts)
        └── mockData.js             # Demo data (projects, portfolio, user)
```

---

## Troubleshooting

### Metro bundler port conflict
```bash
# Kill whatever is on port 8081
npx kill-port 8081
npm start
```

### iOS build fails: pod install issues
```bash
cd ios
pod deintegrate
pod install --repo-update
cd ..
```

### Android: JAVA_HOME not set
```bash
# macOS with Homebrew Java
export JAVA_HOME=$(/usr/libexec/java_home -v 17)
```

### Android emulator not detected
```bash
adb devices   # Should list your emulator
adb kill-server && adb start-server
```

### Reanimated warnings
These are expected in dev mode. The app functions correctly. Ensure `babel.config.js` has `react-native-reanimated/plugin` listed.

### Clean rebuild (nuclear option)
```bash
# Clean all caches
cd android && ./gradlew clean && cd ..
cd ios && xcodebuild clean && cd ..
npm start -- --reset-cache
```

---

## Key App Flows

### 1. Onboarding → Home
App starts at `OnboardingScreen` (3 animated slides) → tapping "Get Started" navigates to `Main` (bottom tabs).

### 2. Buying Credits
`Marketplace` → tap a project → `ProjectDetail` → tap "Buy Credits" → enter tonnes → confirm → credits added to `Portfolio`.

### 3. Retiring Credits
`Portfolio` tab → `Held` → tap "🔥 Retire" → enter reason/beneficiary → confirm → smart contract "burns" token → NFT certificate issued → appears in `Retired` tab.

### 4. Viewing Certificates
`Portfolio` → switch to `Retired` tab → each retired credit shows certificate ID, date, and tCO₂e.

---

## Customization

### Changing project data
Edit `src/utils/mockData.js` → `mockProjects` array. Each project needs: `id`, `name`, `location`, `methodology`, `vintage`, `pricePerTonne`, `available`, `image` (one of: `forest`, `wind`, `methane`, `mangrove`).

### Changing theme colors
Edit `src/utils/theme.js` → `colors` object. All screens consume from this single source.

### Adding a new screen
1. Create `src/screens/YourScreen.js`
2. Import in `src/navigation/AppNavigator.js`
3. Add to `Stack.Navigator` or `Tab.Navigator`

---

## Connecting to Real Stellar / Soroban

This MVP uses mock data. To connect to real Stellar:

1. Install the Stellar SDK:
   ```bash
   npm install @stellar/stellar-sdk
   ```

2. Replace mock functions in `AppContext.js` with real Stellar transactions
3. Deploy Soroban contracts (see `README.md` for contract architecture)
4. Use Freighter wallet for real signing
5. Switch from Testnet to Mainnet when ready:
   ```js
   const server = new StellarSdk.Horizon.Server('https://horizon.stellar.org');
   ```

---

## Requirements Summary

### Minimum Device Specs
- **iOS**: iPhone with iOS 13.0+
- **Android**: Android 8.0 (API 26)+, 2GB RAM

### Development Machine
- **macOS**: Required for iOS builds. Works for Android too.
- **Windows/Linux**: Android builds only.

---

## Support

For questions about the React Native setup, see the [official React Native docs](https://reactnative.dev/docs/environment-setup).

For Stellar/Soroban integration, see [Stellar Developer Documentation](https://developers.stellar.org/).
