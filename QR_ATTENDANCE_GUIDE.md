# QR Code Attendance Guide

## Overview

Students can now mark their own attendance by scanning QR codes. When a student scans a QR code, their attendance record is automatically created in Firestore with their email, name, and timestamp.

## How It Works

### For Students

1. **Scan QR Code**: Student scans the QR code displayed by the admin
2. **Automatic Attendance**: System automatically creates an attendance record with:
   - Student ID (UID)
   - Email
   - Name
   - QR Code ID
   - Timestamp
   - Status: "present"

### For Admins

1. **Generate QR Code**: Admin creates a QR code for a class/session
2. **Display QR Code**: Show the QR code to students
3. **View Attendance**: Admin can view all attendance records in real-time

## Implementation

### Marking Attendance (Student Side)

Use the `markAttendanceByQR` function from `lib/attendance.tsx`:

```typescript
import { markAttendanceByQR } from '@/lib/attendance';
import { getCurrentUser } from '@/lib/auth';

// When student scans QR code
const handleQRScan = async (qrCodeId: string) => {
  try {
    // Get current user data (includes email and name)
    const userData = await getCurrentUser();
    
    if (!userData) {
      alert("Please login first");
      return;
    }

    // Mark attendance
    await markAttendanceByQR(qrCodeId, {
      email: userData.email,
      name: userData.name
    });

    alert("Attendance marked successfully!");
  } catch (error) {
    console.error("Error marking attendance:", error);
    alert("Failed to mark attendance");
  }
};
```

### Example QR Scanner Component

```typescript
import { Camera } from 'expo-camera';
import { useState } from 'react';

export default function QRScanner() {
  const [hasPermission, setHasPermission] = useState(null);

  // Request camera permission
  useEffect(() => {
    (async () => {
      const { status } = await Camera.requestCameraPermissionsAsync();
      setHasPermission(status === 'granted');
    })();
  }, []);

  const handleBarCodeScanned = async ({ data }) => {
    // data contains the QR code ID
    const userData = await getCurrentUser();
    
    await markAttendanceByQR(data, {
      email: userData.email,
      name: userData.name
    });
    
    alert("Attendance marked!");
  };

  return (
    <Camera
      onBarCodeScanned={handleBarCodeScanned}
      style={{ flex: 1 }}
    />
  );
}
```

## Firestore Security

The Firestore rules ensure:

✅ **Students can only create their own attendance records**
- Must include: `studentId`, `email`, `name`, `timestamp`, `status`
- `studentId` must match the authenticated user's UID
- `status` must be one of: `present`, `absent`, `late`

✅ **Students can only read their own attendance records**

✅ **Only admins can update or delete attendance records**

## Data Structure

### Attendance Record Created by Student

```json
{
  "studentId": "abc123xyz",
  "email": "student@example.com",
  "name": "John Doe",
  "qrCodeId": "qr_20251204_class1",
  "timestamp": "2025-12-04T10:30:00.000Z",
  "status": "present",
  "createdAt": "Firestore Timestamp"
}
```

## Required Packages

To implement QR scanning, you'll need:

```bash
# Install camera and barcode scanner
npx expo install expo-camera expo-barcode-scanner

# Or use a QR code library
npm install react-native-qrcode-scanner
```

## Testing

1. **Create test users**:
   - Signup as a student with name "Test Student"
   - Verify user document has `name` field

2. **Test QR scanning**:
   - Generate a test QR code with ID "test-qr-123"
   - Scan the QR code
   - Check Firestore `/attendance` collection for new record

3. **Verify security**:
   - Try to create attendance for another student → Should fail
   - Try to update attendance as student → Should fail
   - Login as admin and update attendance → Should work

## Troubleshooting

### "User data not found in database"
- Make sure user has signed up and their document exists in `/users/{uid}`
- Verify the document has `email` and `name` fields

### "Permission denied"
- Deploy the updated Firestore rules from `firestore.rules`
- Ensure student is authenticated before scanning

### "Missing required fields"
- Ensure you're passing both `email` and `name` to `markAttendanceByQR`
- Check that the user document in Firestore has these fields
