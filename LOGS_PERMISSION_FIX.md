# Logs Permission Fix Guide

## 🔧 Quick Fix Options

### Option 1: Temporary Fix (Recommended for Testing)

1. **Deploy the test rules** to allow all authenticated users to access logs:
   ```bash
   firebase deploy --only firestore:rules --file firestore.rules.test
   ```

2. **Test the logs page** - it should now work for any authenticated user

3. **After confirming it works**, revert to secure rules:
   ```bash
   firebase deploy --only firestore:rules --file firestore.rules
   ```

### Option 2: Fix User Role (Permanent Solution)

1. **Check your current user role**:
   ```javascript
   // In browser console
   await window.runLogDebug();
   ```

2. **If user is not admin**, update the role:
   ```javascript
   // Replace 'your-user-id' with your actual user ID
   await window.updateUserToAdmin('your-user-id');
   ```

3. **Refresh the page** and try accessing logs again

### Option 3: Create Admin User

1. **Register a new user** through the app
2. **Go to Firebase Console** → Firestore Database
3. **Find the user document** in the `users` collection
4. **Change the `role` field** from `"tenant"` to `"admin"`
5. **Save the document**

## 🔍 Debug Steps

### Step 1: Check Current User
```javascript
// In browser console
const user = JSON.parse(localStorage.getItem('user') || '{}');
console.log('Current user:', user);
```

### Step 2: Run Debug Script
```javascript
// In browser console
await window.runLogDebug();
```

### Step 3: Check Logs Collection
```javascript
// In browser console
await window.checkLogsCollection();
```

## 🚨 Common Issues

### Issue: "User does not have admin role"
**Solution**: Update user role to "admin" in Firestore

### Issue: "User document not found"
**Solution**: User needs to be properly registered in Firestore

### Issue: "Firestore access failed"
**Solution**: Check Firebase configuration and connection

### Issue: "Logs collection access failed"
**Solution**: Deploy the test rules temporarily

## 📋 Step-by-Step Fix

1. **Open browser console** (F12)
2. **Run debug script**:
   ```javascript
   await window.runLogDebug();
   ```
3. **Check the output** for specific error messages
4. **Follow the suggested fixes** based on the error
5. **Test the logs page** again

## 🔒 Security Note

The temporary test rules allow all authenticated users to access logs. This is **NOT** recommended for production. Use it only for debugging, then revert to the secure admin-only rules.

## ✅ Verification

After fixing, verify the logs work by:

1. **Opening the Logs page**
2. **Creating a test log**:
   ```javascript
   await window.testLogService();
   ```
3. **Checking if logs appear** in real-time
4. **Testing filters** and search functionality

## 🆘 Still Having Issues?

If the problem persists:

1. **Check Firebase Console** for any error messages
2. **Verify Firestore is enabled** in your project
3. **Check network tab** for failed requests
4. **Ensure you're logged in** with a valid user account

The debug script will provide specific error messages to help identify the exact issue. 