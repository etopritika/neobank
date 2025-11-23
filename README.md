# Neobank - React Native App

A modern React Native application demonstrating clean integration with Privy for user authentication. The app supports email + OTP authentication flows, with session persistence and embedded EVM wallet management.

## Features

- 🔐 **Authentication**

  - Email + OTP authentication with code verification
  - Passkey authentication (biometric/PIN) with automatic signup fallback
  - Session persistence across app restarts using Privy SecureStorage
  - Secure session storage (iOS Keychain / Android Keystore)
  - Form validation using React Hook Form + Zod

- 💼 **Wallet Management**

  - Embedded EVM wallet addresses display
  - Multiple wallet support with automatic indexing
  - Copy wallet address to clipboard functionality
  - Real-time wallet loading states

- 🎨 **Modern UI**
  - Reusable UI components (Button, Input, IconButton)
  - Clean, professional design with consistent styling
  - Responsive layouts with keyboard-aware scrolling
  - Safe area handling for all devices

## Tech Stack

- **Framework**: React Native 0.81.5 with Expo ~54.0.25
- **Navigation**: React Navigation 7.x (Native Stack Navigator)
- **Authentication**: Privy SDK (@privy-io/expo ^0.60.2)
- **Form Management**: React Hook Form ^7.66.1 with Zod ^4.1.12 validation
- **Language**: TypeScript ~5.9.2
- **State Management**: React Context API
- **Icons**: Lucide React Native ^0.554.0
- **Utilities**:
  - Expo Secure Store for secure storage
  - Expo Clipboard for copy functionality
  - React Native Gesture Handler for touch interactions
  - Keyboard Aware Scroll View for better UX

## Project Structure

```
src/
├── features/                # Feature-based organization
│   ├── auth/               # Authentication feature
│   │   ├── components/      # Auth-specific components
│   │   ├── screens/         # SignIn, CodeVerification screens
│   │   ├── context/         # AuthContext
│   │   └── constants/      # Auth constants
│   └── home/               # Home feature
│       ├── components/      # Home-specific components
│       ├── screens/         # HomeScreen
│       └── constants/       # Home constants
├── components/
│   └── ui/                  # Reusable UI components
│       ├── Button/
│       ├── Input/
│       └── IconButton/
├── navigation/              # Navigation setup
├── services/                # External services
│   └── privy.ts            # Privy service configuration
├── types/                   # TypeScript types
├── constants/               # Global constants
├── hooks/                   # Custom hooks
└── utils/                   # Utility functions
```

## Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn package manager
- Expo CLI (installed globally or via npx)
- iOS Simulator (for iOS development) or Android Emulator (for Android development)
- Privy account (free tier available at [privy.io](https://privy.io))

### Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd neobank
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Set up environment variables**

   The app requires Privy credentials. You can set them up in two ways:

   **Option A: Environment variables (recommended for development)**

   Create a `.env` file in the root directory:

   ```env
   EXPO_PUBLIC_PRIVY_APP_ID=your_privy_app_id
   EXPO_PUBLIC_PRIVY_CLIENT_ID=your_privy_client_id
   ```

   **Option B: EAS Build configuration (for production builds)**

   The `eas.json` file contains build-specific environment variables. Update the values in the `env` section for each build profile.

   Get your Privy credentials:

   - Sign up at [privy.io](https://privy.io)
   - Create a new application
   - Copy your App ID and Client ID from the dashboard

4. **Start the development server**

   ```bash
   npm start
   ```

   This will start the Expo development server. You can then:

   - Press `i` to open iOS simulator
   - Press `a` to open Android emulator
   - Press `w` to open in web browser
   - Scan the QR code with Expo Go app on your device

5. **Run on a specific platform**

   ```bash
   # iOS
   npm run ios

   # Android
   npm run android

   # Web
   npm run web
   ```

### Building for Production

The project uses EAS Build for production builds. Configuration is in `eas.json`:

```bash
# Install EAS CLI
npm install -g eas-cli

# Login to Expo
eas login

# Build for production
eas build --profile production --platform ios
eas build --profile production --platform android
```

## Authentication Flow

### Email + OTP Flow

1. User enters email address on the Sign In screen
2. Email is validated using Zod schema (must be valid email format)
3. System sends OTP code to the provided email via Privy
4. User is navigated to Code Verification screen
5. User enters the 6-digit verification code received via email
6. Code can be pasted from clipboard using the "Paste" button
7. System authenticates user and creates session
8. User is automatically redirected to Home screen
9. Session is persisted securely for future app launches

### Passkey Flow

Passkey authentication is fully implemented using Privy's passkey hooks:

1. User taps "Sign In with Passkey" button
2. System attempts to login with existing passkey
3. If no passkey exists, system automatically creates a new passkey (signup)
4. System prompts for biometric/PIN authentication (Face ID, Touch ID, or device PIN)
5. Upon successful authentication, user is logged in
6. User is automatically redirected to Home screen

**Technical Details:**

- Uses `useLoginWithPasskey` hook for existing users
- Falls back to `useSignupWithPasskey` if no passkey exists
- Relying party is set to `neobank.app` (configured in app.json)
- Passkeys are stored in device secure enclave (iOS) or hardware security module (Android)

### Session Persistence

- Sessions are automatically persisted using Privy's SecureStorage (expo-secure-store)
- Tokens are stored in device secure storage:
  - iOS: Keychain Services
  - Android: Keystore System
- On app restart, Privy automatically restores the session
- Users remain logged in across app restarts
- No need to re-enter credentials
- Session state is checked via `isReady` flag before allowing authentication actions

## Privy Integration

### How Privy Authentication Works

Privy uses secure token-based authentication:

1. **Token Storage**: Tokens are stored in device SecureStorage (iOS Keychain / Android Keystore)
2. **Session Management**: Privy handles session lifecycle automatically via `usePrivy()` hook
3. **Token Refresh**: Tokens are automatically refreshed when needed
4. **Security**: All sensitive data is encrypted at rest
5. **Initialization**: The app waits for Privy to be ready (`isReady` flag) before allowing authentication

### Wallet Management

The app uses Privy's embedded Ethereum wallet feature:

- **Automatic Wallet Creation**: Privy automatically creates embedded EVM wallets for authenticated users
- **Multiple Wallets**: Users can have multiple wallet addresses
- **Wallet Display**: Wallets are displayed on the Home screen with:
  - Wallet address (full Ethereum address)
  - Wallet index (shown when user has 2+ wallets)
  - Copy to clipboard functionality
- **Real-time Updates**: Wallet list updates automatically when wallets are created

### Configuration

Privy configuration is centralized in `src/services/privy.ts`:

```typescript
import { privyService } from "~/services/privy";

// Get configuration
const config = privyService.getConfig();
// Returns: { appId, clientId }

// Validate configuration
const validation = privyService.validateConfig();
// Returns: { isValid: boolean, config?: {...}, error?: string }
```

The service reads environment variables:

- `EXPO_PUBLIC_PRIVY_APP_ID` (required)
- `EXPO_PUBLIC_PRIVY_CLIENT_ID` (optional)

### Metro Configuration

The app includes custom Metro resolver configuration for Privy packages in `metro.config.js`:

- Handles `jose` package resolution for browser compatibility
- Enables package exports for `@privy-io/*` packages

## Components

### UI Components

All UI components are located in `src/components/ui/` and follow a consistent structure with separate style files.

#### Button

Reusable button component with variants and sizes. Supports disabled state and custom styling.

```tsx
import { Button } from "~/components/ui";

<Button
  title="Click Me"
  variant="primary" // or "secondary"
  size="small" // or "medium", "large"
  onPress={handlePress}
  disabled={false}
  style={customStyles} // optional
/>;
```

**Props:**

- `title`: string - Button text
- `variant`: "primary" | "secondary" - Visual style variant
- `size`: "small" | "medium" | "large" - Button size
- `onPress`: () => void - Press handler
- `disabled?`: boolean - Disabled state
- `style?`: ViewStyle - Additional styles

#### Input

Text input component with label and optional right element. Supports all standard TextInput props.

```tsx
import { Input } from "~/components/ui";

<Input
  label="Email"
  placeholder="Enter email"
  value={email}
  onChangeText={setEmail}
  autoComplete="email"
  textContentType="emailAddress"
  keyboardType="email-address"
  rightElement={<Button title="Paste" />}
  editable={true}
/>;
```

**Props:**

- `label`: string - Input label
- `placeholder?`: string - Placeholder text
- `value`: string - Input value
- `onChangeText`: (text: string) => void - Change handler
- `rightElement?`: ReactNode - Element to display on the right
- All standard React Native `TextInput` props are supported

#### IconButton

Button component that displays only an icon. Used for actions like copy, delete, etc.

```tsx
import { IconButton } from "~/components/ui";
import { Copy } from "lucide-react-native";

<IconButton
  icon={<Copy size={16} color={colors.buttonPrimaryText} />}
  size="small" // or "medium", "large"
  onPress={handlePress}
  style={customStyles} // optional
/>;
```

**Props:**

- `icon`: ReactNode - Icon element (typically from lucide-react-native)
- `size`: "small" | "medium" | "large" - Button size
- `onPress`: () => void - Press handler
- `style?`: ViewStyle - Additional styles

### Feature Components

#### SignInForm

Form component for email authentication with validation. Located in `src/features/auth/components/SignInForm/`.

- Uses React Hook Form for form management
- Zod schema validation for email
- Handles email code sending
- Includes passkey sign-in button (not yet functional)

#### WalletItem

Component for displaying wallet addresses. Located in `src/features/home/components/WalletItem/`.

- Displays full Ethereum wallet address
- Shows wallet index when user has 2+ wallets
- Copy to clipboard functionality
- Uses Lucide icons for visual feedback

#### UserInfoItem

Component for displaying user information in key-value format. Located in `src/features/home/components/UserInfoItem/`.

## TypeScript Path Aliases

The project uses path aliases for cleaner imports. Configured in `tsconfig.json`:

```typescript
// Instead of
import { colors } from "../../../constants/colors";

// Use
import { colors } from "~/constants/colors";
```

Available aliases:

- `~/constants/*` → `src/constants/*`
- `~/types/*` → `src/types/*`
- `~/services/*` → `src/services/*`
- `~/components/*` → `src/components/*`
- `~/features/*` → `src/features/*`
- `~/navigation/*` → `src/navigation/*`
- `~/hooks/*` → `src/hooks/*`
- `~/utils/*` → `src/utils/*`
- `@/*` → `src/*` (alternative alias)

## Key Dependencies

### Core Framework

- **expo ~54.0.25**: React Native framework with managed workflow
- **react ^19.2.0**: React library
- **react-native 0.81.5**: React Native core

### Authentication & Wallet

- **@privy-io/expo ^0.60.2**: Privy SDK for authentication and wallet management
- **@privy-io/expo-native-extensions ^0.0.5**: Native extensions for Privy

### Navigation

- **@react-navigation/native ^7.1.20**: Navigation library
- **@react-navigation/native-stack ^7.6.3**: Stack navigator

### Form Management

- **react-hook-form ^7.66.1**: Form state management
- **@hookform/resolvers ^5.2.2**: Validation resolvers
- **zod ^4.1.12**: Schema validation

### UI & Utilities

- **lucide-react-native ^0.554.0**: Icon library
- **react-native-gesture-handler ^2.29.1**: Gesture handling
- **react-native-safe-area-context ^5.6.2**: Safe area handling
- **react-native-keyboard-aware-scroll-view ^0.9.5**: Keyboard-aware scrolling

### Expo Modules

- **expo-secure-store ~15.0.7**: Secure storage (used by Privy)
- **expo-clipboard ^8.0.7**: Clipboard access
- **expo-dev-client ~6.0.18**: Development client
- **expo-apple-authentication ~8.0.7**: Apple authentication support

### Crypto & Web3

- **@ethersproject/shims ^5.8.0**: Ethereum library shims
- **expo-crypto ~15.0.7**: Cryptographic functions
- **react-native-get-random-values ^2.0.0**: Random value generation

## Navigation Structure

The app uses React Navigation with two main navigators:

### AuthNavigator

- **SignIn**: Email input and passkey button
- **CodeVerification**: OTP code entry screen

### AppNavigator

- **Home**: Main screen after authentication, displays user info and wallets

Navigation is conditionally rendered based on authentication state:

- If `isAuthenticated === false`: Shows `AuthNavigator`
- If `isAuthenticated === true`: Shows `AppNavigator`

Navigation types are defined in `src/types/navigation.ts` for type safety.

## App Initialization

The app entry point is `App.tsx`, which sets up:

1. **Required Polyfills**:

   - `fast-text-encoding` for text encoding
   - `react-native-get-random-values` for crypto
   - `@ethersproject/shims` for Ethereum compatibility
   - `react-native-gesture-handler` for gestures

2. **Provider Setup**:

   - `PrivyProvider`: Wraps the app with Privy context
   - `AuthProvider`: Provides authentication context
   - `NavigationContainer`: React Navigation container

3. **Loading State**: Shows loading indicator while Privy initializes (`isReady` check)

4. **Conditional Navigation**: Renders `AppNavigator` or `AuthNavigator` based on authentication state

## Testing

### Manual Testing Checklist

#### Authentication Flow

- [ ] **Email Validation**: Enter invalid email, verify error message
- [ ] **Email + OTP**: Enter valid email, receive code, verify successfully
- [ ] **Code Verification**: Enter correct code, verify login
- [ ] **Code Verification**: Enter incorrect code, verify error
- [ ] **Paste Code**: Copy code from email, paste using button, verify works
- [ ] **Change Email**: Navigate back from code screen, verify email can be changed
- [ ] **Passkey Authentication**: Tap passkey button, complete biometric/PIN, verify login (test on physical device)
- [ ] **Passkey Signup**: First-time passkey use, verify automatic signup flow

#### Session Management

- [ ] **Session Persistence**: Login, close app, reopen, verify still logged in
- [ ] **Logout**: Logout from home screen, verify return to sign-in
- [ ] **Loading State**: Verify loading indicator shows during Privy initialization

#### Wallet Display

- [ ] **Wallet Loading**: Verify "Loading wallets..." shows initially
- [ ] **Wallet Display**: Verify wallet addresses appear after loading
- [ ] **Multiple Wallets**: If multiple wallets exist, verify all are shown
- [ ] **Wallet Index**: If 2+ wallets, verify index numbers appear
- [ ] **Copy Address**: Tap copy button, verify address copied and alert shown
- [ ] **No Wallets**: Verify "No wallet found" message if no wallets

#### UI/UX

- [ ] **Keyboard Handling**: Verify keyboard-aware scrolling works
- [ ] **Safe Areas**: Verify content respects safe areas on all devices
- [ ] **Error Handling**: Verify error alerts display correctly
- [ ] **Disabled States**: Verify buttons disable when appropriate
- [ ] **Form Validation**: Verify validation errors display correctly

### Testing Approach

For comprehensive testing, consider:

1. **Unit Tests** (Not yet implemented)

   - Test utility functions (`src/utils/validation.ts`)
   - Test service functions (`src/services/privy.ts`)
   - Test component rendering with React Testing Library

2. **Integration Tests** (Not yet implemented)

   - Test authentication flows end-to-end
   - Test navigation between screens
   - Test session persistence logic

3. **E2E Tests** (Not yet implemented)
   - Use Detox or Maestro for end-to-end testing
   - Test complete user flows
   - Test on real devices and simulators

### Recommended Testing Tools

- **Unit/Integration**: Jest + React Native Testing Library
- **E2E**: Detox (iOS/Android) or Maestro
- **Type Checking**: TypeScript compiler (`tsc --noEmit`)

## Development

### Code Style

- Use TypeScript for type safety with strict mode enabled
- Follow feature-based architecture (all features in `src/features/`)
- Keep components small and focused with single responsibility
- Extract reusable logic into custom hooks (place in `src/hooks/`)
- Use centralized constants (place in feature `constants/` or `src/constants/`)
- Separate styles into `.styles.ts` files alongside components
- Use path aliases (`~/`) for all imports from `src/`

### Project Architecture

The app follows a feature-based architecture:

```
src/
├── features/          # Feature modules (auth, home)
│   ├── auth/         # Authentication feature
│   │   ├── components/    # Feature-specific components
│   │   ├── screens/       # Feature screens
│   │   ├── context/       # Feature context providers
│   │   ├── constants/     # Feature constants
│   │   └── index.ts       # Feature exports
│   └── home/         # Home feature
├── components/        # Shared UI components
├── navigation/        # Navigation configuration
├── services/          # External service integrations
├── types/             # TypeScript type definitions
├── constants/         # Global constants
├── hooks/             # Custom React hooks
└── utils/             # Utility functions
```

### Adding New Features

1. Create feature folder in `src/features/[feature-name]/`
2. Add subdirectories:
   - `components/` - Feature-specific components
   - `screens/` - Feature screens
   - `context/` - Context providers if needed
   - `constants/` - Feature constants
3. Create `index.ts` to export public API of the feature
4. Update navigation in `src/navigation/` if adding new screens
5. Add types to `src/types/navigation.ts` for new routes
6. Use path aliases for all imports

### Form Validation

The app uses React Hook Form with Zod for validation:

```typescript
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { emailSchema } from "~/utils/validation";

const {
  control,
  handleSubmit,
  formState: { errors },
} = useForm({
  resolver: zodResolver(emailSchema),
  defaultValues: { email: "" },
});
```

Validation schemas are defined in `src/utils/validation.ts` using Zod.

### Environment Variables

All environment variables must be prefixed with `EXPO_PUBLIC_` to be accessible in the app:

```env
EXPO_PUBLIC_PRIVY_APP_ID=your_app_id
EXPO_PUBLIC_PRIVY_CLIENT_ID=your_client_id
```

These are read at build time and embedded in the app bundle.

### App Configuration

The app configuration is in `app.json`:

- **Bundle IDs**:
  - iOS: `com.neobank.app`
  - Android: `com.neobank.app`
- **Associated Domains**: Configured for passkey support (`webcredentials:neobank.app`)
- **Android Intent Filters**: Configured for deep linking via `assetlinks.json`
- **Orientation**: Portrait only
- **Splash Screen**: Custom splash screen configured

### EAS Build Configuration

Build profiles are configured in `eas.json`:

- **development**: Development client with hot reload
- **production**: Production builds with auto-increment version

Each profile includes environment variables for Privy configuration.

## Known Limitations

1. **Environment Variables**: The app requires `EXPO_PUBLIC_PRIVY_APP_ID` to be set. If not provided, the app will throw an error on startup.

2. **Wallet Creation**: Wallets are automatically created by Privy. The app doesn't provide UI for manual wallet creation or management beyond viewing addresses.

3. **Passkey Platform Support**: Passkey authentication requires:
   - iOS 16+ with Face ID or Touch ID enabled
   - Android 9+ with biometric authentication enabled
   - Physical device (not available in simulators/emulators)

## Troubleshooting

### AutoComplete Not Working

AutoComplete may not work in development mode or simulators:

- Test on real devices for best results
- Use production builds for full feature support
- Ensure proper `autoComplete` and `textContentType` props are set
- iOS requires proper `textContentType` values for autofill to work

### Session Not Persisting

- Verify Privy configuration is correct (check environment variables)
- Check that `isReady` is properly awaited before authentication actions
- Ensure SecureStorage permissions are granted (usually automatic)
- On iOS, verify Keychain access is enabled
- On Android, verify Keystore is accessible

### Build Issues

- Clear cache: `expo start -c` or `npx expo start -c`
- Reinstall dependencies:
  ```bash
  rm -rf node_modules package-lock.json
  npm install
  ```
- Check Expo SDK version compatibility (currently using ~54.0.25)
- For EAS builds, verify `eas.json` configuration is correct

### Metro Bundler Issues

- If you encounter module resolution errors with Privy packages:
  - Check `metro.config.js` is properly configured
  - Restart Metro bundler with cache cleared
  - Verify all `@privy-io/*` packages are installed

### TypeScript Errors

- Ensure all path aliases are correctly configured in `tsconfig.json`
- Use the `~/` prefix for imports from `src/` directories
- Run `npx tsc --noEmit` to check for type errors

### Wallet Not Displaying

- Ensure user is authenticated (`isAuthenticated === true`)
- Check that Privy is ready (`isReady === true`)
- Wallets are created automatically by Privy - there may be a delay
- Verify `useEmbeddedEthereumWallet()` hook is properly used

## Security Considerations

### Current Security Features

- ✅ Secure token storage via Privy SecureStorage (iOS Keychain / Android Keystore)
- ✅ Encrypted session data at rest
- ✅ Automatic token refresh
- ✅ Form validation to prevent invalid input
- ✅ Type-safe navigation with TypeScript

### Security Best Practices for Production

Before deploying to production, consider:

1. **Environment Variables**: Never commit `.env` files or `eas.json` with real credentials to version control
2. **API Security**: Implement rate limiting for authentication endpoints
3. **Error Handling**: Avoid exposing sensitive error messages to users
4. **Code Obfuscation**: Enable code obfuscation in production builds
5. **Certificate Pinning**: Consider implementing certificate pinning for API calls
6. **Biometric Security**: Ensure passkey implementation uses device secure enclave
7. **Deep Linking**: Validate and sanitize deep link parameters
8. **Secure Storage**: Verify all sensitive data uses SecureStorage, never AsyncStorage

### Privacy

- User data is managed by Privy according to their privacy policy
- Wallet addresses are stored locally and displayed to the user
- No personal data is collected beyond what's required for authentication

## License

0BSD - See LICENSE file for details

## Contributing

This is a demonstration project showcasing Privy integration with React Native and Expo.

### For Production Use

If adapting this codebase for production, ensure:

- ✅ Comprehensive error handling and user feedback
- ✅ Unit, integration, and E2E testing
- ✅ Security audits and penetration testing
- ✅ Performance optimization and monitoring
- ✅ Accessibility compliance (WCAG 2.1 AA minimum)
- ✅ Internationalization (i18n) support
- ✅ Analytics and crash reporting
- ✅ Proper logging and monitoring
- ✅ Code review process
- ✅ CI/CD pipeline setup

### Development Guidelines

- Follow the existing code style and architecture patterns
- Use TypeScript for all new code
- Add proper error handling for all async operations
- Write tests for new features
- Update documentation when adding features
- Use semantic versioning for releases
