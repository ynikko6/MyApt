import { auth, db } from './config.js';
import { collection, query, where, getDocs, addDoc, serverTimestamp } from 'firebase/firestore';
import { notificationHelpers } from './notificationService.js';

// Test notification permissions
export const testNotificationPermissions = async () => {
  try {
    console.log('🧪 Testing notification permissions...');
    
    // Get current user
    const currentUser = auth.currentUser;
    if (!currentUser) {
      console.error('❌ No authenticated user found');
      return { success: false, error: 'No authenticated user' };
    }
    
    console.log('👤 Current user:', currentUser.uid);
    
    // Get all admin users
    const adminQuery = query(collection(db, 'users'), where('role', '==', 'admin'));
    const adminSnapshot = await getDocs(adminQuery);
    
    if (adminSnapshot.empty) {
      console.log('⚠️ No admin users found');
      return { success: false, error: 'No admin users found' };
    }
    
    console.log(`📊 Found ${adminSnapshot.docs.length} admin users`);
    
    // Test creating a notification for each admin
    const results = [];
    for (const adminDoc of adminSnapshot.docs) {
      const adminData = adminDoc.data();
      console.log(`📝 Testing notification for admin: ${adminData.email}`);
      
      try {
        const notification = await notificationHelpers.createPaymentNotification(
          adminData.uid,
          {
            id: 'test-payment-id',
            amount: 1000,
            tenantName: 'Test Tenant',
            status: 'Processing',
            paymentMethod: 'Cash',
            submittedBy: currentUser.uid,
            tenantId: currentUser.uid
          },
          'admin'
        );
        
        if (notification.success) {
          console.log(`✅ Successfully created notification for ${adminData.email}`);
          results.push({ admin: adminData.email, success: true });
        } else {
          console.error(`❌ Failed to create notification for ${adminData.email}:`, notification.error);
          results.push({ admin: adminData.email, success: false, error: notification.error });
        }
      } catch (error) {
        console.error(`❌ Error creating notification for ${adminData.email}:`, error);
        results.push({ admin: adminData.email, success: false, error: error.message });
      }
    }
    
    const successCount = results.filter(r => r.success).length;
    const totalCount = results.length;
    
    console.log(`📊 Test Results: ${successCount}/${totalCount} notifications created successfully`);
    
    return {
      success: successCount > 0,
      results,
      summary: {
        total: totalCount,
        successful: successCount,
        failed: totalCount - successCount
      }
    };
    
  } catch (error) {
    console.error('❌ Test failed:', error);
    return { success: false, error: error.message };
  }
};

// Test direct Firestore write
export const testDirectFirestoreWrite = async () => {
  try {
    console.log('🧪 Testing direct Firestore write...');
    
    const currentUser = auth.currentUser;
    if (!currentUser) {
      console.error('❌ No authenticated user found');
      return { success: false, error: 'No authenticated user' };
    }
    
    // Try to create a test notification directly
    const testNotification = {
      type: 'payment',
      recipientId: currentUser.uid, // Send to self for testing
      title: 'Test Notification',
      message: 'This is a test notification',
      data: {
        paymentId: 'test-123',
        amount: 1000,
        status: 'Processing',
        action: 'view_payment',
        senderId: currentUser.uid
      },
      priority: 'high',
      icon: 'payment',
      createdAt: serverTimestamp(),
      read: false
    };
    
    console.log('📝 Attempting to create test notification...');
    const docRef = await addDoc(collection(db, 'notifications'), testNotification);
    
    console.log('✅ Successfully created test notification with ID:', docRef.id);
    
    return {
      success: true,
      notificationId: docRef.id,
      message: 'Direct Firestore write successful'
    };
    
  } catch (error) {
    console.error('❌ Direct Firestore write failed:', error);
    return { success: false, error: error.message };
  }
};

// Run all tests
export const runAllNotificationTests = async () => {
  console.log('🚀 Starting notification permission tests...\n');
  
  // Test 1: Direct Firestore write
  console.log('=== Test 1: Direct Firestore Write ===');
  const directTest = await testDirectFirestoreWrite();
  console.log('Result:', directTest);
  console.log('');
  
  // Test 2: Notification service
  console.log('=== Test 2: Notification Service ===');
  const serviceTest = await testNotificationPermissions();
  console.log('Result:', serviceTest);
  console.log('');
  
  // Summary
  console.log('=== Test Summary ===');
  console.log(`Direct Write: ${directTest.success ? '✅ PASS' : '❌ FAIL'}`);
  console.log(`Service Test: ${serviceTest.success ? '✅ PASS' : '❌ FAIL'}`);
  
  if (directTest.success && serviceTest.success) {
    console.log('\n🎉 All tests passed! Notification system is working correctly.');
  } else {
    console.log('\n⚠️ Some tests failed. Check the errors above.');
  }
  
  return {
    directTest,
    serviceTest,
    allPassed: directTest.success && serviceTest.success
  };
}; 