# 🚀 Deploy Firestore Rules - Quick Guide

## The Problem

You're seeing: **"Missing or insufficient permissions"**

This happens because your **local** `firestore.rules` file is different from what's deployed on Firebase.

## The Solution

You need to deploy the updated rules to Firebase. Here are your options:

---

## Option 1: Firebase Console (Easiest) ✅

1. **Open Firebase Console**
   - Go to: https://console.firebase.google.com/
   - Select project: `ojtproj-e20be`

2. **Navigate to Firestore Rules**
   - Click **Firestore Database** in left sidebar
   - Click **Rules** tab at the top

3. **Copy & Paste Rules**
   - Open your local file: `firestore.rules`
   - Copy ALL the contents
   - Paste into the Firebase Console editor
   - Click **Publish** button

4. **Wait for deployment** (takes ~10 seconds)

5. **Test your app** - The permission error should be gone!

---

## Option 2: Firebase CLI (For Developers)

### First Time Setup

```bash
# Install Firebase CLI globally
npm install -g firebase-tools

# Login to Firebase
firebase login

# Initialize Firebase in your project
cd /Users/priyankachauhan/Desktop/attendance/attendance
firebase init firestore
```

When prompted:
- **Firestore Rules file**: Press Enter (keep default: `firestore.rules`)
- **Firestore Indexes file**: Press Enter (keep default: `firestore.indexes.json`)
- **Overwrite existing files?**: Type `N` (No)

### Deploy Rules

```bash
# Deploy only the rules (fast)
firebase deploy --only firestore:rules

# Or deploy everything
firebase deploy
```

---

## What Changed in the Rules?

### Latest Update: Metadata Collection Rules ✨

**Added support for class count tracking:**
- ✅ All authenticated users can **read** metadata (e.g., `totalClasses` count)
- ✅ Only admins can **create/update** metadata (e.g., increment class count)
- ✅ Fixes the "class count not updating" issue in settings

**New rules added:**
```rules
match /metadata/{docId} {
  allow read: if isSignedIn();
  allow create, update: if isAdmin();
  allow delete: if isAdmin();
}
```

### Previous Fix: Attendance Collection

**Before (Broken ❌)**
- Only allowed `studentId` field
- Required `isStudent()` check which needed user document lookup
- Didn't support old attendance format with `uid`

**After (Fixed ✅)**
- Supports **both** `uid` and `studentId` fields
- Allows any authenticated user to read their own records
- Backward compatible with existing attendance records
- Simpler permission checks = faster queries

---

## Verify Deployment

After deploying, check in Firebase Console:
1. Go to **Firestore Database** → **Rules**
2. Look for this line around line 54:
   ```
   allow read: if isSignedIn() && (
     isAdmin() || 
     (resource.data.studentId == request.auth.uid) ||
     (resource.data.uid == request.auth.uid)
   );
   ```

If you see that, you're good! ✅

---

## Still Getting Errors?

### Check Authentication
```typescript
// Make sure user is logged in
import { auth } from './lib/firebase';
console.log("Current user:", auth.currentUser?.uid);
```

### Check Firestore Data
- Go to Firebase Console → Firestore Database → Data
- Open an attendance document
- Verify it has either `uid` or `studentId` field

### Clear Cache
```bash
# Stop the app
# Clear Expo cache
npx expo start --clear
```

---

## Quick Deploy Command

```bash
cd /Users/priyankachauhan/Desktop/attendance/attendance
firebase deploy --only firestore:rules
```

That's it! 🎉
