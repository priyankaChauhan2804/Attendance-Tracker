# Login Flow with Firestore Role Verification

## How It Works

### 1. User Selects Role During Login
- User enters email and password
- User selects their role: **Student** or **Admin**

### 2. Authentication & Verification
When the user clicks "Login":

1. **Firebase Authentication**: User is authenticated with email/password
2. **Fetch from Firestore**: The system fetches the user's document from `/users/{uid}` collection
3. **Role Verification**: The selected role is compared with the role stored in Firestore
4. **Access Control**: 
   - ✅ If roles match → User is logged in and routed to appropriate dashboard
   - ❌ If roles don't match → Error message: "Access denied. You are registered as {actual_role}, not {selected_role}"

### 3. Routing
Based on the **actual role from Firestore** (not the selected role):
- **Admin role** → Redirects to `/(admin-tabs)` - Admin Dashboard
- **Student role** → Redirects to `/(tabs)` - Student Dashboard

## Example Scenarios

### Scenario 1: Correct Role Selection ✅
- User registered as: `admin`
- User selects: `admin`
- Result: Successfully logs in → Admin Dashboard

### Scenario 2: Incorrect Role Selection ❌
- User registered as: `student`
- User selects: `admin`
- Result: Error - "Access denied. You are registered as student, not admin"

### Scenario 3: No Role Selection
- User doesn't select a role (defaults to student)
- System fetches actual role from Firestore
- Result: Routes based on actual role in database

## Data Flow

```
Login Page (login.tsx)
    ↓
    User enters: email, password, selectedRole
    ↓
Auth Service (lib/auth.ts)
    ↓
    1. Firebase Auth: signInWithEmailAndPassword()
    ↓
    2. Firestore: fetchDocFromServer("users", uid)
    ↓
    3. Verify: selectedRole === userData.role
    ↓
    4. Return: { success: true, role: userData.role }
    ↓
Login Page
    ↓
    Route based on result.role:
    - admin → /(admin-tabs)
    - student → /(tabs)
```

## Security Benefits

1. **Role Verification**: Users cannot access admin features by simply selecting "admin" during login
2. **Database as Source of Truth**: The actual role is always fetched from Firestore
3. **Clear Error Messages**: Users are informed if they select the wrong role
4. **Firestore Security Rules**: Backend rules enforce role-based access (see `firestore.rules`)

## Testing

To test the flow:

1. **Create an admin user**:
   - Signup with any email
   - Manually update Firestore: Set `role: "admin"` in `/users/{uid}`

2. **Create a student user**:
   - Signup with any email
   - Role defaults to `"student"`

3. **Test scenarios**:
   - Login as admin, select admin → Should work ✅
   - Login as admin, select student → Should fail ❌
   - Login as student, select admin → Should fail ❌
   - Login as student, select student → Should work ✅
