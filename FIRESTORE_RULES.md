# Firestore Security Rules Setup

## Current Implementation

The app currently uses **hardcoded email checks** for role-based routing:
- `admin@gmail.com` → Admin role
- `student@gmail.com` → Student role
- All other emails → Student role (default)

This is implemented in `lib/auth.ts` and doesn't require Firestore queries for authentication.

## Firestore Rules

The `firestore.rules` file contains comprehensive security rules for when you want to use Firestore properly. These rules provide:

### Role-Based Access Control

1. **Users Collection** (`/users/{userId}`)
   - Users can read their own profile
   - Admins can read all user profiles
   - Anyone can create their account during signup (with email, role, createdAt)
   - Only admins can change user roles
   - Users can update their own profile (except role)
   - Only admins can delete users

2. **Attendance Collection** (`/attendance/{attendanceId}`)
   - Students can only read their own attendance records
   - Admins can read all attendance records
   - **Students can create their own attendance records when scanning QR codes** (with email, name, timestamp, status)
   - Admins can create any attendance records
   - Only admins can update or delete attendance records

3. **QR Codes Collection** (`/qrcodes/{qrCodeId}`)
   - All authenticated users can read QR codes (students need to scan)
   - Only admins can create, update, or delete QR codes

4. **Metadata Collection** (`/metadata/{docId}`)
   - All authenticated users can read metadata (e.g., `totalClasses` count for displaying in settings)
   - Only admins can create or update metadata (e.g., incrementing `totalClasses` when adding a new class)
   - Only admins can delete metadata

## Deploying Firestore Rules

### Option 1: Firebase Console (Recommended for beginners)

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project: `ojtproj-e20be`
3. Navigate to **Firestore Database** → **Rules** tab
4. Copy the contents of `firestore.rules` and paste into the editor
5. Click **Publish**

### Option 2: Firebase CLI

```bash
# Install Firebase CLI (if not already installed)
npm install -g firebase-tools

# Login to Firebase
firebase login

# Initialize Firebase in your project (if not already done)
firebase init firestore

# Deploy the rules
firebase deploy --only firestore:rules
```

## Data Structure

### User Document (`/users/{uid}`)
```json
{
  "email": "student@gmail.com",
  "name": "John Doe",
  "role": "student",  // or "admin"
  "createdAt": "2025-12-04T10:14:00.000Z"
}
```

### Attendance Document (`/attendance/{id}`)
**Created by Student (QR Scan):**
```json
{
  "studentId": "user-uid-here",
  "email": "student@gmail.com",
  "name": "John Doe",
  "qrCodeId": "qr-code-id-here",
  "timestamp": "2025-12-04T10:14:00.000Z",
  "status": "present",
  "createdAt": "Firestore Timestamp"
}
```

**Created by Admin:**
```json
{
  "studentId": "user-uid-here",
  "timestamp": "2025-12-04T10:14:00.000Z",
  "status": "present"  // or "absent", "late"
}
```

### QR Code Document (`/qrcodes/{id}`)
```json
{
  "code": "unique-qr-code-string",
  "createdBy": "admin-uid",
  "createdAt": "2025-12-04T10:14:00.000Z",
  "expiresAt": "2025-12-04T11:14:00.000Z",
  "isActive": true
}
```

### Metadata Document (`/metadata/attendance_stats`)
```json
{
  "totalClasses": 25
}
```

This document stores the global count of total classes held. It's:
- **Read by students** to display total classes in their settings screen
- **Updated by admins** when they add a new class via the "Add New Class" button

## Switching from Hardcoded to Database Roles

If you want to switch from hardcoded emails to database-driven roles:

1. Deploy the Firestore rules (see above)
2. Update `lib/auth.ts`:
   - Remove the hardcoded email checks
   - Uncomment the Firestore fetch logic
   - Use `fetchDocFromServer("users", user.uid)` to get the role

The previous implementation is still in your git history if you need to reference it.
