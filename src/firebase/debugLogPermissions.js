import { getDoc, doc, collection, getDocs, query, where } from 'firebase/firestore';
import { db } from './config';
import { getLogs, createLog, LOG_TYPES, LOG_PRIORITIES } from './logService';

// Debug function to check user permissions and role
export const debugLogPermissions = async (userId) => {
  console.log('🔍 Debugging log permissions for user:', userId);
  
  try {
    // Check if user exists in Firestore
    console.log('\n1️⃣ Checking if user exists in Firestore...');
    const userDoc = await getDoc(doc(db, 'users', userId));
    
    if (!userDoc.exists()) {
      console.error('❌ User document does not exist in Firestore');
      return {
        success: false,
        error: 'User document not found in Firestore'
      };
    }
    
    const userData = userDoc.data();
    console.log('✅ User found in Firestore:', {
      uid: userData.uid,
      email: userData.email,
      role: userData.role,
      status: userData.status
    });
    
    // Check if user has admin role
    console.log('\n2️⃣ Checking user role...');
    if (userData.role !== 'admin') {
      console.error('❌ User does not have admin role. Current role:', userData.role);
      return {
        success: false,
        error: `User does not have admin role. Current role: ${userData.role}`,
        userData
      };
    }
    
    console.log('✅ User has admin role');
    
    // Test basic Firestore access
    console.log('\n3️⃣ Testing basic Firestore access...');
    try {
      const testQuery = await getDocs(collection(db, 'users'));
      console.log('✅ Basic Firestore access working. Users count:', testQuery.size);
    } catch (error) {
      console.error('❌ Basic Firestore access failed:', error);
      return {
        success: false,
        error: 'Basic Firestore access failed',
        firestoreError: error
      };
    }
    
    // Test logs collection access
    console.log('\n4️⃣ Testing logs collection access...');
    try {
      const logsQuery = await getDocs(collection(db, 'logs'));
      console.log('✅ Logs collection access working. Logs count:', logsQuery.size);
    } catch (error) {
      console.error('❌ Logs collection access failed:', error);
      return {
        success: false,
        error: 'Logs collection access failed',
        logsError: error
      };
    }
    
    // Test log service functions
    console.log('\n5️⃣ Testing log service functions...');
    try {
      const logsResult = await getLogs({ limit: 5 });
      if (logsResult.success) {
        console.log('✅ getLogs function working. Retrieved logs:', logsResult.logs.length);
      } else {
        console.error('❌ getLogs function failed:', logsResult.error);
        return {
          success: false,
          error: 'getLogs function failed',
          logsResult
        };
      }
    } catch (error) {
      console.error('❌ Log service test failed:', error);
      return {
        success: false,
        error: 'Log service test failed',
        serviceError: error
      };
    }
    
    // Test creating a log entry
    console.log('\n6️⃣ Testing log creation...');
    try {
      const createResult = await createLog({
        type: LOG_TYPES.SYSTEM_HEALTH_CHECK,
        message: 'Debug test log entry',
        priority: LOG_PRIORITIES.LOW,
        performedBy: userId,
        data: {
          debug: true,
          timestamp: new Date().toISOString()
        }
      });
      
      if (createResult.success) {
        console.log('✅ Log creation working. Created log ID:', createResult.logId);
      } else {
        console.error('❌ Log creation failed:', createResult.error);
        return {
          success: false,
          error: 'Log creation failed',
          createResult
        };
      }
    } catch (error) {
      console.error('❌ Log creation test failed:', error);
      return {
        success: false,
        error: 'Log creation test failed',
        createError: error
      };
    }
    
    console.log('\n🎉 All permission tests passed!');
    return {
      success: true,
      userData,
      message: 'All log permissions are working correctly'
    };
    
  } catch (error) {
    console.error('❌ Debug failed:', error);
    return {
      success: false,
      error: 'Debug failed',
      debugError: error
    };
  }
};

// Function to check if logs collection exists and has data
export const checkLogsCollection = async () => {
  console.log('📋 Checking logs collection...');
  
  try {
    const logsSnapshot = await getDocs(collection(db, 'logs'));
    console.log('✅ Logs collection exists');
    console.log('📊 Total logs in collection:', logsSnapshot.size);
    
    if (logsSnapshot.size > 0) {
      const firstLog = logsSnapshot.docs[0].data();
      console.log('📝 Sample log structure:', {
        id: logsSnapshot.docs[0].id,
        type: firstLog.type,
        message: firstLog.message,
        priority: firstLog.priority,
        timestamp: firstLog.timestamp
      });
    }
    
    return {
      success: true,
      count: logsSnapshot.size,
      exists: true
    };
  } catch (error) {
    console.error('❌ Error checking logs collection:', error);
    return {
      success: false,
      error: error.message,
      exists: false
    };
  }
};

// Function to create a test admin user if needed
export const createTestAdminUser = async () => {
  console.log('👤 Creating test admin user...');
  
  try {
    const testAdminData = {
      uid: 'test-admin-123',
      email: 'test-admin@example.com',
      username: 'testadmin',
      fullName: 'Test Admin User',
      role: 'admin',
      status: 'active',
      createdAt: new Date(),
      updatedAt: new Date()
    };
    
    // Note: This would need to be done through the actual user creation process
    // For now, we'll just log what needs to be done
    console.log('📝 To create a test admin user, you need to:');
    console.log('1. Register a new user through the app');
    console.log('2. Manually update their role to "admin" in Firestore');
    console.log('3. Or use the Firebase Console to create a user document');
    
    return {
      success: true,
      message: 'Test admin user creation instructions provided',
      testData: testAdminData
    };
  } catch (error) {
    console.error('❌ Error creating test admin user:', error);
    return {
      success: false,
      error: error.message
    };
  }
};

// Function to update user role to admin
export const updateUserToAdmin = async (userId) => {
  console.log('🔧 Updating user to admin role:', userId);
  
  try {
    const { updateDoc } = await import('firebase/firestore');
    const userRef = doc(db, 'users', userId);
    
    await updateDoc(userRef, {
      role: 'admin',
      updatedAt: new Date()
    });
    
    console.log('✅ User role updated to admin successfully');
    return {
      success: true,
      message: 'User role updated to admin'
    };
  } catch (error) {
    console.error('❌ Error updating user role:', error);
    return {
      success: false,
      error: error.message
    };
  }
};

// Main debug function
export const runLogDebug = async () => {
  console.log('🚀 Starting comprehensive log permission debug...');
  
  // Get current user ID (you'll need to provide this)
  const currentUser = JSON.parse(localStorage.getItem('user') || '{}');
  const userId = currentUser.uid;
  
  if (!userId) {
    console.error('❌ No user ID found. Please log in first.');
    return {
      success: false,
      error: 'No user ID found. Please log in first.'
    };
  }
  
  console.log('👤 Current user ID:', userId);
  
  // Check logs collection
  const collectionCheck = await checkLogsCollection();
  if (!collectionCheck.success) {
    console.error('❌ Logs collection check failed');
    return collectionCheck;
  }
  
  // Debug permissions
  const permissionCheck = await debugLogPermissions(userId);
  
  if (!permissionCheck.success) {
    console.log('\n🔧 Suggested fixes:');
    
    if (permissionCheck.error.includes('admin role')) {
      console.log('1. Update user role to admin in Firestore');
      console.log('2. Or create a new admin user');
    }
    
    if (permissionCheck.error.includes('Firestore access')) {
      console.log('1. Check Firebase configuration');
      console.log('2. Verify Firestore is enabled');
    }
    
    if (permissionCheck.error.includes('Logs collection')) {
      console.log('1. Check Firestore security rules');
      console.log('2. Verify logs collection exists');
    }
  }
  
  return permissionCheck;
};

// Expose functions for browser console
if (typeof window !== 'undefined') {
  window.debugLogPermissions = debugLogPermissions;
  window.checkLogsCollection = checkLogsCollection;
  window.createTestAdminUser = createTestAdminUser;
  window.updateUserToAdmin = updateUserToAdmin;
  window.runLogDebug = runLogDebug;
} 