# 📋 Attendance Tracker

A cross-platform mobile app (Android, iOS, Web) built with **Expo** and **React Native** for tracking student attendance. Students mark their own attendance by scanning a QR code, while admins generate QR codes and monitor attendance in real time. Data is stored and secured with **Firebase** (Auth + Firestore).

## ✨ Features

- **Role-based login** — users sign in as *Student* or *Admin*, and access is verified against their role in Firestore (not just what they select). See [`LOGIN_FLOW.md`](./LOGIN_FLOW.md) for details.
- **QR code attendance** — admins generate a session QR code; students scan it with the in-app camera to instantly mark themselves present. See [`QR_ATTENDANCE_GUIDE.md`](./QR_ATTENDANCE_GUIDE.md).
- **Real-time records** — attendance is written straight to Firestore, so admins see check-ins as they happen.
- **Locked-down security rules** — Firestore rules ensure students can only create/read their own attendance records, with required fields (`studentId`, `email`, `name`, `timestamp`, `status`) and only admins can update or delete records. See [`FIRESTORE_RULES.md`](./FIRESTORE_RULES.md).
- **File-based routing** — separate navigation stacks for students (`/(tabs)`) and admins (`/(admin-tabs)`) via `expo-router`.

## 🧱 Tech Stack

| Layer | Technology |
|---|---|
| Framework | [Expo](https://expo.dev) 54 / React Native 0.81 / React 19 |
| Navigation | `expo-router`, `@react-navigation` |
| Backend | [Firebase](https://firebase.google.com/) (Authentication + Firestore) |
| Camera / QR | `expo-camera`, `expo-barcode-scanner`, `react-native-qrcode-svg` |
| Storage | `@react-native-async-storage/async-storage` |
| Language | TypeScript |

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (LTS recommended)
- npm
- The [Expo Go](https://expo.dev/go) app (for quick testing) or an Android/iOS emulator
- A [Firebase project](https://console.firebase.google.com/) with **Authentication** (Email/Password) and **Firestore** enabled

### Installation

1. Clone the repository

   ```bash
   git clone https://github.com/priyankaChauhan2804/Attendance-Tracker.git
   cd Attendance-Tracker
   ```

2. Install dependencies

   ```bash
   npm install
   ```

3. Configure Firebase

   Add your Firebase project config (from the Firebase console) to the app's Firebase initialization file, and deploy the provided security rules:

   ```bash
   firebase deploy --only firestore:rules
   ```

   See [`FIRESTORE_RULES.md`](./FIRESTORE_RULES.md) and [`DEPLOY_RULES.md`](./DEPLOY_RULES.md) for the full setup and deployment steps.

4. Start the app

   ```bash
   npx expo start
   ```

   From the Expo CLI output you can launch the app in:
   - A [development build](https://docs.expo.dev/develop/development-builds/introduction/)
   - An [Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/)
   - An [iOS simulator](https://docs.expo.dev/workflow/ios-simulator/)
   - [Expo Go](https://expo.dev/go), for a quick sandbox

### Other useful scripts

```bash
npm run android   # run on Android
npm run ios       # run on iOS
npm run web       # run in the browser
npm run lint      # lint the project
```

## 📁 Project Structure

```
.
├── app/                # Screens & file-based routes (expo-router)
├── components/         # Reusable UI components
├── hooks/              # Custom React hooks
├── lib/                # Firebase, auth, and attendance logic (e.g. lib/attendance.tsx)
├── assets/images/      # App icons, images
├── firestore.rules     # Firestore security rules
└── app.json            # Expo app configuration
```

## 🔐 How Attendance Works (Quick Summary)

1. Admin generates and displays a QR code for a class/session.
2. Student opens the app, scans the QR code with their camera.
3. The app calls `markAttendanceByQR(qrCodeId, { email, name })` from `lib/attendance.tsx`.
4. A new attendance document is created in Firestore with the student's ID, email, name, QR code ID, timestamp, and status (`present`).
5. Firestore security rules validate the write and prevent students from editing records or marking attendance on someone else's behalf.

For the full implementation walkthrough and troubleshooting tips, see [`QR_ATTENDANCE_GUIDE.md`](./QR_ATTENDANCE_GUIDE.md).

## 📚 Additional Documentation

- [`LOGIN_FLOW.md`](./LOGIN_FLOW.md) — role-based authentication and routing
- [`QR_ATTENDANCE_GUIDE.md`](./QR_ATTENDANCE_GUIDE.md) — QR scanning implementation and data structure
- [`QR_SCANNER_IMPROVEMENTS.md`](./QR_SCANNER_IMPROVEMENTS.md) — scanner UX/reliability notes
- [`FIRESTORE_RULES.md`](./FIRESTORE_RULES.md) — Firestore security rules explained
- [`DEPLOY_RULES.md`](./DEPLOY_RULES.md) — how to deploy rules to Firebase

## 🤝 Contributing

Contributions, issues, and feature requests are welcome. Feel free to open a pull request or file an issue.

## 📄 License

No license has been specified for this project yet. Add a `LICENSE` file if you'd like to make usage terms explicit.