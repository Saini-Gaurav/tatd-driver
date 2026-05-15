# TATD Driver App

A production-grade React Native mobile application built with **Expo SDK 54**, **TypeScript**, and **Redux Toolkit** for the TATD Driver platform.

---

## 📋 Features

- **Login Screen** — Mobile number input with 10-digit validation and real API integration
- **OTP Verification Screen** — 4-box OTP input UI with auto-focus, backspace navigation, countdown timer & resend
- **Dashboard Screen** — Welcome message, stats cards, time-based greeting, language info
- **Language Toggle** — Animated EN/Hindi switcher backed by Redux Toolkit + API call
- **Global Error Handling** — Network timeouts, server errors, validation errors with user-friendly alerts
- **Bilingual UI** — Complete English & Hindi string support across all 3 screens
- **Smooth Animations** — Entrance animations, spring transitions, shake on error
- **Responsive Layout** — Adapts to all screen sizes with SafeAreaProvider

---

## 🏗 Project Structure

```
tatd-driver-app/
├── App.tsx                          # Root entry: Redux Provider + Navigation + Toast
├── app.json                         # Expo configuration
├── package.json
├── tsconfig.json
├── babel.config.js
└── src/
    ├── components/
    │   ├── CustomButton.tsx         # Animated pressable button (primary/secondary/outline/ghost)
    │   ├── CustomInput.tsx          # Animated text input with icon, label, error shake
    │   ├── OTPInput.tsx             # 4-box OTP input with auto-advance & backspace
    │   ├── LanguageToggle.tsx       # Sliding EN/हि toggle with Redux dispatch
    │   ├── LoadingOverlay.tsx       # Modal loading spinner
    │   └── index.ts                 # Barrel exports
    ├── constants/
    │   └── index.ts                 # COLORS, FONTS, API_ENDPOINTS, STRINGS (en + hi)
    ├── hooks/
    │   └── index.ts                 # useAppDispatch, useAppSelector, useStrings, useAuth, useLanguage
    ├── navigation/
    │   └── AppNavigator.tsx         # Stack navigator (Login → OTPVerification → Dashboard)
    ├── screens/
    │   ├── LoginScreen.tsx
    │   ├── OTPVerificationScreen.tsx
    │   └── DashboardScreen.tsx
    ├── services/
    │   └── api.ts                   # Typed fetch wrappers with timeout & error classification
    ├── store/
    │   ├── index.ts                 # configureStore
    │   ├── exports.ts               # Barrel action exports
    │   └── slices/
    │       ├── authSlice.ts         # loginDriver + verifyOtp async thunks
    │       └── languageSlice.ts     # switchLanguage async thunk
    ├── types/
    │   └── index.ts                 # All TypeScript interfaces & navigation types
    └── utils/
        └── validation.ts            # validateMobile, validateOtp, formatMobile, maskMobile
```

---

## 🚀 Getting Started

### Prerequisites

| Tool | Version |
|------|---------|
| Node.js | ≥ 18.x |
| npm | ≥ 9.x or yarn ≥ 1.22 |
| Expo CLI | Latest |
| Expo Go app | Latest (on device) |

### Notes
- The API uses `application/x-www-form-urlencoded` encoding (not JSON) as required by the PHP backend
- Language toggle updates the UI instantly (optimistic update) and syncs to the API in the background
- OTP screen auto-submits when all 4 digits are entered
- On iOS, the OTP field supports native SMS auto-fill via `textContentType="oneTimeCode"`

### Installation

```bash
# 1. Install Expo CLI globally (if not already)
npm install -g expo-cli

# 2. Navigate into the project folder
cd tatd-driver-app

# 3. Install dependencies
npm install
```

### Running the App

```bash
# Start the Expo development server
npm start
# or
npx expo start

# Run on Android emulator / device
npm run android
# or
npx expo start --android

# Run on iOS simulator (macOS only)
npm run ios
# or
npx expo start --ios

# Run in browser (limited features)
npm run web
```

### Scanning with Expo Go

1. Install **Expo Go** from the Play Store / App Store
2. Run `npm start`
3. Scan the QR code shown in the terminal using Expo Go

---

## 🌐 API Reference

### 1. Login
```
POST https://www.tatd.in/app-api/driver/login/driver-login.php
Content-Type: application/json

{
  "mobile": "1234567890",
  "user_type": "Driver",
  "app_version": "2.37",
  "app_type": "android"
}
```

**Success Response:** `{ status: true, message: "OTP sent" }`  
**Error Response:** `{ status: false, message: "..." }`

---

### 2. Verify OTP
```
POST https://www.tatd.in/app-api/driver/login/verify-otp-login.php
Content-Type: application/json

{
  "mobile": "1234567890",
  "otp": "1234",
  "user_type": "Driver",
  "app_version": "2.37",
  "app_type": "android"
}
```

---

### 3. Switch Language
```
POST https://www.tatd.in/app-api/driver/trusted-driver/switch-language-api.php
Content-Type: application/json

{
  "action": "update_language",
  "current_language": "english"
}
```

---

## 🗂 State Management (Redux Toolkit)

### Auth Slice (`src/store/slices/authSlice.ts`)
| State Key | Type | Description |
|-----------|------|-------------|
| `mobile` | `string \| null` | Logged-in mobile number |
| `token` | `string \| null` | Auth token from OTP verify |
| `isAuthenticated` | `boolean` | Session validity |
| `loading` | `boolean` | API in-progress flag |
| `error` | `string \| null` | Last error message |

**Actions:** `loginDriver(mobile)`, `verifyOtp({mobile, otp})`, `clearError()`, `logout()`

### Language Slice (`src/store/slices/languageSlice.ts`)
| State Key | Type | Description |
|-----------|------|-------------|
| `current` | `'english' \| 'hindi'` | Active language |
| `loading` | `boolean` | API in-progress |
| `error` | `string \| null` | Last error |

**Actions:** `switchLanguage(lang)`, `clearLanguageError()`, `setLanguageLocally(lang)`

---

## ⚠️ Error Handling Strategy

The app uses a **3-layer error handling approach:**

1. **Validation Layer** (`src/utils/validation.ts`)  
   Catches invalid mobile format, empty fields, invalid OTP format *before* any API call.

2. **API Layer** (`src/services/api.ts`)  
   - `fetchWithTimeout` aborts requests after 15 seconds → throws `NetworkError`
   - Non-2xx HTTP → throws `ServerError`
   - `status: false` in response body → dispatches `rejectWithValue` in thunk

3. **UI Layer** (screens)  
   - Redux `error` state triggers `Alert.alert` with the message + OK to clear
   - Input shake animation on validation errors
   - Language toggle falls back to local update on network error (graceful degradation)

---

## 🎨 Design System

All design tokens live in `src/constants/index.ts`:

```typescript
COLORS.primary      = '#0A2463'   // Deep navy
COLORS.accent       = '#F4A261'   // Warm orange
COLORS.success      = '#10B981'   // Green
COLORS.error        = '#EF4444'   // Red
COLORS.background   = '#F0F4FF'   // Light blue-gray
```

---

## 🌍 Internationalization

All UI strings are defined in `STRINGS.english` and `STRINGS.hindi` inside `src/constants/index.ts`.

Use the `useStrings()` hook anywhere to get the current language's strings:

```typescript
const strings = useStrings();
// strings.login.submitButton → "Send OTP" or "OTP भेजें"
```

---

## 📦 Key Dependencies

| Package | Purpose |
|---------|---------|
| `expo ~54.0.0` | Expo SDK & toolchain |
| `react-native 0.81.5` | Core framework |
| `@react-navigation/stack` | Screen stack navigation |
| `@reduxjs/toolkit` | State management |
| `react-redux` | React bindings for Redux |
| `react-native-safe-area-context` | Safe area insets |
| `@expo/vector-icons` | Icon library (Ionicons) |
| `react-native-toast-message` | Toast notifications |

---

## 🔒 Security Notes

- No sensitive data stored in plain local storage
- Auth token held in Redux memory only (cleared on logout)
- Mobile number masked in logs (`maskMobile` utility)
- API requests use HTTPS exclusively
- OTP validation happens both client-side (format) and server-side

---

## 🧪 Manual Test Scenarios

| Scenario | Steps | Expected |
|----------|-------|----------|
| Empty mobile | Tap "Send OTP" with blank field | Error: "Please enter your mobile number" |
| Invalid mobile | Enter "12345" → Send OTP | Error: "Please enter a valid 10-digit number" |
| Valid mobile | Enter "9876543210" → Send OTP | Navigate to OTP screen |
| Empty OTP | Tap "Verify OTP" with blank boxes | Error shown below boxes |
| Wrong OTP digits | Enter "ab12" | Only numeric digits accepted |
| Language toggle EN→HI | Tap toggle on Dashboard | All text switches to Hindi |
| Language toggle HI→EN | Tap toggle again | Switches back to English |
| Logout | Tap logout icon → Confirm | Returns to Login screen, state cleared |
| Back from OTP | Tap ← Back | Returns to Login screen |

---

## 👨‍💻 Author

Built as part of TATD Mobile Developer Assessment.  
Stack: **React Native + Expo SDK 54 + TypeScript + Redux Toolkit**
