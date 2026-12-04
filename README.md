# 💬 ZingChat – Cross-Platform Chat Application

**ZingChat** is a modern cross-platform chat application UI developed using Expo, React Native, and TypeScript. It provides a user-friendly messaging experience with account registration, profile customization, chat navigation, and light/dark theme support.

The application is designed with a clean interface, smooth animations, and reusable UI components for Android, iOS, and web platforms.

---

## ✨ Features

- **Animated Splash Screen** – Attractive animated splash screen with light and dark theme support.
- **User Registration** – Register accounts using first name, last name, country code, and phone number.
- **Profile Customization** – Upload profile images or select from built-in avatars.
- **Chat List** – Display conversations with unread message counts.
- **Search Chats** – Search for conversations using the chat list search feature.
- **Bottom Navigation** – Navigate between Chats, Status, Calls, and Communities.
- **Individual Chat Screen** – View chat conversations through an individual messaging interface.
- **Message Indicators** – Display message delivery and read indicators.
- **Theme Support** – Switch between light and dark themes.
- **Image Picker** – Select profile images using Expo Image Picker.
- **Responsive UI** – Cross-platform interface for Android, iOS, and web.
- **Modern Styling** – NativeWind and Tailwind CSS-based styling.

---

## 🛠️ Tech Stack

| Technology | Description |
|---|---|
| Expo SDK 54 | Cross-platform development framework |
| React 19 | UI library |
| React Native 0.81 | Mobile application framework |
| TypeScript | Programming language |
| React Navigation | Application navigation |
| NativeWind | Tailwind CSS styling for React Native |
| Tailwind CSS | Utility-first CSS framework |
| Expo Image Picker | Profile image selection |
| AsyncStorage | Local data storage |
| Reanimated | Smooth animations |

---

## 📂 Project Structure

```text
ZingChat/
│
├── App.tsx
├── index.ts
│
├── assets/
│   ├── logos/
│   ├── splash/
│   └── avatars/
│
├── src/
│   ├── api/
│   │   └── UserService.ts
│   │
│   ├── components/
│   │   ├── context/
│   │   └── ui/
│   │
│   ├── screens/
│   │   ├── registration/
│   │   ├── chat/
│   │   └── tabs/
│   │
│   ├── theme/
│   │   └── ThemeProvider.tsx
│   │
│   └── util/
│       ├── form validation
│       └── image validation
│
├── app.json
├── package.json
├── tailwind.config.js
├── global.css
└── README.md
```

### Folder Description

- **assets/** – Contains application logos, splash screen assets, and profile avatars.
- **api/** – Handles backend API communication and account registration.
- **components/** – Contains reusable UI components and shared context.
- **screens/** – Contains registration, chat, and bottom-tab screens.
- **theme/** – Manages light and dark theme configurations.
- **util/** – Contains form validation and image validation utilities.

---

## ⚙️ Prerequisites

Before running the project, ensure that you have installed:

- Node.js
- npm (Node Package Manager)
- Expo Go application or an Android development environment
- Android Studio (for Android emulator)
- Xcode (for native iOS development on macOS)

---

## 🚀 Getting Started

Follow these steps to set up and run the ZingChat application.

### Step 1 – Clone the Repository

```bash
git clone https://github.com/yasirugomida30/ZingChat.git
```

Navigate to the project directory:

```bash
cd ZingChat
```

### Step 2 – Install Dependencies

Install the required project dependencies:

```bash
npm install
```

### Step 3 – Configure Environment Variables

Create a `.env` file in the project root directory.

Add the following configuration:

```env
EXPO_PUBLIC_APP_OWNER=ZingChat
EXPO_PUBLIC_APP_VERSION=1.0
EXPO_PUBLIC_APP_URL=https://your-api-host.example
```

Replace the example API URL with your actual backend server URL.

**Important:** The application automatically appends `/ChatApp` to `EXPO_PUBLIC_APP_URL` when constructing the registration API endpoint.

### Step 4 – Start the Application

Run the following command:

```bash
npm start
```

This starts the Expo development server and displays the available development options.

---

## 📱 Run on Different Platforms

ZingChat supports Android, iOS, and web development environments.

**Android**

```bash
npm run android
```

**iOS**

```bash
npm run ios
```

**Web**

```bash
npm run web
```

---

## 🔗 Backend Integration

ZingChat integrates with a backend account registration service to submit user registration details.

### Registration Data

The application sends multipart form data containing the following fields:

| Parameter | Description |
|---|---|
| `firstName` | User's first name |
| `lastName` | User's last name |
| `countryCode` | Selected country calling code |
| `contactNo` | User's phone number |
| `profileImage` | Selected profile image |

### API Endpoint

The registration request is submitted to:

```text
${EXPO_PUBLIC_APP_URL}/ChatApp/UserController
```

### Backend Service

The API communication is implemented in:

```text
src/api/UserService.ts
```

The backend processes the registration information through the `UserController` endpoint.

---

## 🎨 Application Interface

ZingChat includes the following main application screens:

1. **Splash Screen** – Animated application introduction.
2. **Registration Screen** – User account registration and profile setup.
3. **Chat List Screen** – Displays conversations and unread counts.
4. **Status Screen** – Status navigation interface.
5. **Calls Screen** – Calls navigation interface.
6. **Communities Screen** – Community navigation interface.
7. **Individual Chat Screen** – Messaging conversation interface.

---

## 📌 Current Development Status

The following application components have been implemented:

- Registration interface and navigation flow.
- Profile image selection and built-in avatar selection.
- Light and dark theme support.
- Chat list interface with search and unread counts.
- Bottom-tab navigation.
- Individual chat interface.
- Message delivery and read indicators.
- Backend account registration integration.

**Development Notes:**

Some features currently use placeholder interfaces or local demonstration data. These include:

- Status functionality.
- Calls functionality.
- Communities functionality.
- Chat message storage and messaging operations.

Full real-time messaging and additional backend functionality may require further implementation.

---

## 🔐 Security Considerations

- Validate registration data before submitting requests.
- Use HTTPS for production API communication.
- Validate uploaded profile images.
- Avoid exposing private backend credentials.
- Configure appropriate backend validation and access controls.
- Remember that `EXPO_PUBLIC_` environment variables are included in the client application and must not contain secrets.

---

## 📄 License

No license has currently been specified for this project. Add an appropriate license before distributing or publishing the project publicly.

---

## 👨‍💻 Developer

**ZingChat – Cross-Platform Chat Application**

Developed using Expo, React Native, and TypeScript.

**GitHub Repository:**  
https://github.com/yasirugomida30/ZingChat

---

⭐ If you find this project useful, consider giving it a star on GitHub!
