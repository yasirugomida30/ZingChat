# ZingChat

ZingChat is a cross-platform chat application UI built with Expo and React Native. It includes registration, profile/avatar selection, a chat list, bottom-tab navigation, and an individual chat screen.

## Features

- Animated splash screen with light/dark theme support
- Account registration flow with name, country code, phone number, and profile image
- Profile image picker and built-in avatar selection
- Chat list with search and unread counts
- Bottom tabs for chats, status, calls, and communities
- Individual chat interface with messages and delivery/read indicators
- NativeWind/Tailwind CSS styling

## Tech Stack

- Expo SDK 54
- React 19 and React Native 0.81
- TypeScript
- React Navigation
- NativeWind and Tailwind CSS
- Expo Image Picker
- AsyncStorage
- Reanimated

## Project Structure

```text
.
├── App.tsx                  # App providers and stack navigation
├── index.ts                 # Expo root-component registration
├── assets/                  # Logos, splash assets, and avatars
├── src/
│   ├── api/                 # Backend account service
│   ├── components/          # Shared context and UI components
│   ├── screens/             # Registration, chat, and tab screens
│   ├── theme/               # Light/dark theme provider
│   └── util/                # Form and image validation helpers
├── app.json                 # Expo application configuration
├── package.json             # Scripts and dependencies
├── tailwind.config.js       # NativeWind/Tailwind configuration
└── global.css               # Tailwind directives
```

## Prerequisites

- Node.js and npm
- Expo Go or an Android/iOS development environment

## Getting Started

1. Clone the repository:

```bash
git clone https://github.com/yasirugomida30/ZingChat.git
cd ZingChat
```

2. Install dependencies:

```bash
npm install
```

3. Create or update `.env` with the backend URL:

```dotenv
EXPO_PUBLIC_APP_OWNER=ZingChat
EXPO_PUBLIC_APP_VERSION=1.0
EXPO_PUBLIC_APP_URL=https://your-api-host.example
```

`EXPO_PUBLIC_APP_URL` is appended with `/ChatApp` and used by `src/api/UserService.ts` to submit account data to `UserController`.

4. Start Expo:

```bash
npm start
```

## Run on a Platform

```bash
npm run android
npm run ios
npm run web
```

## Backend Integration

Account creation sends multipart form data containing:

- `firstName`
- `lastName`
- `countryCode`
- `contactNo`
- `profileImage`

The app posts this data to:

```text
${EXPO_PUBLIC_APP_URL}/ChatApp/UserController
```

## Current Status

The registration, navigation, theme, and chat UI flows are implemented. Several tab screens and chat features currently use placeholder or local demo data, including status, calls, communities, and the message list.

## License

No license has been specified for this project.
