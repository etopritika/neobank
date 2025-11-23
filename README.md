# Neobank - React Native App

A modern React Native application demonstrating clean integration with Privy for user authentication. The app supports email + OTP authentication flows, with session persistence and embedded EVM wallet management.

## Features

- 🔐 **Authentication**

  - Email + OTP authentication with code verification
  - ~~Passkey authentication (biometric/PIN)~~ - **Currently DISABLED** (not yet implemented for Android)
  - Session persistence across app restarts using Privy SecureStorage
  - Form validation using React Hook Form + Zod

- 💼 **Wallet Management**

  - Embedded EVM wallet addresses display
  - Multiple wallet support with automatic indexing
  - Copy wallet address to clipboard functionality

- 🎨 **Modern UI**
  - Reusable UI components (Button, Input, IconButton)
  - Clean, professional design with consistent styling

## Tech Stack

- **Framework**: React Native 0.81.5 with Expo ~54.0.25
- **Navigation**: React Navigation 7.x
- **Authentication**: Privy SDK (@privy-io/expo ^0.60.2)
- **Form Management**: React Hook Form + Zod
- **Language**: TypeScript ~5.9.2

## Project Structure

```
src/
├── features/          # Feature-based organization
│   ├── auth/         # Authentication feature
│   └── home/         # Home feature
├── components/ui/     # Reusable UI components
├── navigation/        # Navigation setup
├── services/          # External services (Privy)
├── types/             # TypeScript types
├── constants/         # Global constants
└── utils/             # Utility functions
```

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Expo CLI
- Privy account ([privy.io](https://privy.io))

### Installation

1. **Clone and install**

   ```bash
   git clone <repository-url>
   cd neobank
   npm install
   ```

2. **Set up environment variables**

   Create a `.env` file in the root directory:

   ```env
   EXPO_PUBLIC_PRIVY_APP_ID=your_privy_app_id
   EXPO_PUBLIC_PRIVY_CLIENT_ID=your_privy_client_id
   ```

   Get your Privy credentials:

   - Sign up at [privy.io](https://privy.io)
   - Create a new application
   - Copy your App ID and Client ID from the dashboard

3. **Start the development server**

   ```bash
   npm start
   ```

   Then press `i` for iOS, `a` for Android, or `w` for web.

### Building for Production

```bash
# Install EAS CLI
npm install -g eas-cli

# Login and build
eas login
eas build --profile production --platform ios
eas build --profile production --platform android
```

## Authentication Flow

### Email + OTP Flow

1. User enters email address
2. System sends OTP code via Privy
3. User enters verification code
4. System authenticates and creates session
5. Session persists across app restarts

### Passkey Flow

**⚠️ NOTE: Passkey authentication is currently DISABLED - not yet implemented for Android**

Passkey authentication was planned but is currently disabled due to lack of Android support in the Privy SDK. The code is commented out with TODO markers for future implementation.

### Session Persistence

- Sessions are automatically persisted using Privy SecureStorage
- Tokens stored in device secure storage (iOS Keychain / Android Keystore)
- Users remain logged in across app restarts

## Privy Integration

### Authentication & Token Management

Privy uses a secure token-based authentication system to manage user sessions:

#### Token-Based Authentication Flow

1. **Initial Authentication**: When a user successfully authenticates (e.g., via email + OTP), Privy generates secure access tokens
2. **Token Storage**: Tokens are automatically stored in device secure storage using Privy's SecureStorage (built on expo-secure-store)
3. **Session Management**: Privy manages the entire session lifecycle automatically via the `usePrivy()` hook
4. **Token Refresh**: Access tokens are automatically refreshed when needed, ensuring continuous authentication
5. **Session Restoration**: On app restart, Privy automatically retrieves stored tokens and restores the user session

#### Secure Storage Architecture

Privy uses platform-native secure storage mechanisms:

- **iOS**: Tokens are stored in the iOS Keychain Services, which provides hardware-backed encryption and secure enclave protection
- **Android**: Tokens are stored in the Android Keystore System, which uses hardware security modules (HSM) when available

#### Key Features

- **Automatic Encryption**: All tokens are encrypted at rest using platform-native encryption
- **Hardware Security**: On supported devices, tokens leverage hardware security modules for additional protection
- **Transparent Management**: The app doesn't need to manually handle token storage, refresh, or expiration - Privy handles everything automatically
- **Session Persistence**: Users remain authenticated across app restarts without re-entering credentials

#### Implementation Details

The app uses Privy's `isReady` flag to ensure tokens are loaded before allowing authentication actions:

```typescript
const { user, isReady } = usePrivy();
// Wait for isReady === true before allowing auth operations
```

This ensures that stored tokens are retrieved and validated before the app attempts any authentication-related operations.

### Configuration

Privy configuration is in `src/services/privy.ts`. The service reads:

- `EXPO_PUBLIC_PRIVY_APP_ID` (required)
- `EXPO_PUBLIC_PRIVY_CLIENT_ID` (optional)

### Wallet Management

- Privy automatically creates embedded EVM wallets for authenticated users
- Wallets are displayed on the Home screen with copy functionality

## TypeScript Path Aliases

The project uses path aliases for cleaner imports:

```typescript
import { colors } from "~/constants/colors";
import { Button } from "~/components/ui";
```

Available aliases: `~/constants/*`, `~/types/*`, `~/services/*`, `~/components/*`, `~/features/*`, `~/navigation/*`, `~/hooks/*`, `~/utils/*`

## Known Limitations

1. **Environment Variables**: The app requires `EXPO_PUBLIC_PRIVY_APP_ID` to be set
2. **Wallet Creation**: Wallets are automatically created by Privy, no manual creation UI
3. **Passkey Authentication**: Currently **DISABLED** - not yet implemented for Android

## Troubleshooting

### Session Not Persisting

- Verify Privy configuration (check environment variables)
- Ensure SecureStorage permissions are granted

### Build Issues

- Clear cache: `expo start -c`
- Reinstall dependencies: `rm -rf node_modules package-lock.json && npm install`

### TypeScript Errors

- Use `~/` prefix for imports from `src/` directories
- Run `npx tsc --noEmit` to check for type errors

## License

0BSD - See LICENSE file for details
