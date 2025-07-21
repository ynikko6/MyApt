import { 
  collection, 
  addDoc, 
  serverTimestamp,
  getDocs,
  query,
  where,
  updateDoc,
  doc
} from 'firebase/firestore';
import { db } from './config';
import { autoCreateNotifications, notificationHelpers } from './notificationService';

// Test admin notifications functionality
export const testAdminNotifications = {
  // Test notification permissions
  async testNotificationPermissions() {
    try {
      console.log('🧪 Testing notification permissions...');
      
      // Get current user
      const { getAuth } = await import('firebase/auth');
      const auth = getAuth();
      const currentUser = auth.currentUser;
      
      if (!currentUser) {
        console.log('❌ No user logged in');
        return { success: false, error: 'No user logged in' };
      }
      
      console.log('✅ Current user:', currentUser.email);
      
      // Test creating a simple notification
      const testNotification = {
        type: 'message',
        recipientId: currentUser.uid,
        title: 'Test Notification',
        message: 'This is a test notification to verify permissions',
        data: {
          senderId: currentUser.uid,
          action: 'test'
        },
        priority: 'medium',
        icon: 'info'
      };
      
      const { createNotification } = await import('./notificationService');
      const result = await createNotification(testNotification);
      
      if (result.success) {
        console.log('✅ Notification permissions working!');
        return { success: true, message: 'Notification permissions are working' };
      } else {
        console.log('❌ Notification permissions failed:', result.error);
        return { success: false, error: result.error };
      }
      
    } catch (error) {
      console.error('❌ Error testing notification permissions:', error);
      return { success: false, error: error.message };
    }
  },

  // Test payment notifications for admins
  async testPaymentNotifications() {
    try {
      console.log('🧪 Testing admin payment notifications...');
      
      // Get all admin users
      const adminQuery = query(collection(db, 'users'), where('role', '==', 'admin'));
      const adminSnapshot = await getDocs(adminQuery);
      
      if (adminSnapshot.empty) {
        console.log('❌ No admin users found. Please create an admin user first.');
        return { success: false, error: 'No admin users found' };
      }
      
      const admins = adminSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      console.log(`✅ Found ${admins.length} admin users:`, admins.map(a => a.email));
      
      // Create a test payment
      const testPayment = {
        id: 'test-payment-' + Date.now(),
        tenantId: 'test-tenant-id',
        tenantName: 'Test Tenant',
        amount: 1500,
        status: 'Paid',
        paymentDate: new Date(),
        apartmentNumber: 'Apt 101'
      };
      
      // Test admin payment notification
      const notificationResult = await autoCreateNotifications.onPaymentUpdate(
        testPayment, 
        'Pending' // previous status
      );
      
      console.log(`✅ Created ${notificationResult.length} payment notifications for admins`);
      
      return { 
        success: true, 
        adminCount: admins.length,
        notificationCount: notificationResult.length,
        message: `Payment notifications sent to ${admins.length} admin(s)`
      };
      
    } catch (error) {
      console.error('❌ Error testing payment notifications:', error);
      return { success: false, error: error.message };
    }
  },

  // Test message notifications for admins
  async testMessageNotifications() {
    try {
      console.log('🧪 Testing admin message notifications...');
      
      // Get all admin users
      const adminQuery = query(collection(db, 'users'), where('role', '==', 'admin'));
      const adminSnapshot = await getDocs(adminQuery);
      
      if (adminSnapshot.empty) {
        console.log('❌ No admin users found. Please create an admin user first.');
        return { success: false, error: 'No admin users found' };
      }
      
      const admins = adminSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      console.log(`✅ Found ${admins.length} admin users:`, admins.map(a => a.email));
      
      // Test message notification for first admin
      const firstAdmin = admins[0];
      const testMessage = {
        id: 'test-message-' + Date.now(),
        senderId: 'test-tenant-id',
        senderName: 'Test Tenant',
        receiverId: firstAdmin.uid,
        content: 'This is a test message to verify admin notifications are working.'
      };
      
      const notificationResult = await autoCreateNotifications.onMessageSent(testMessage);
      
      console.log('✅ Message notification created for admin:', firstAdmin.email);
      
      return { 
        success: true, 
        adminEmail: firstAdmin.email,
        notificationResult,
        message: `Message notification sent to admin: ${firstAdmin.email}`
      };
      
    } catch (error) {
      console.error('❌ Error testing message notifications:', error);
      return { success: false, error: error.message };
    }
  },

  // Test maintenance notifications for admins
  async testMaintenanceNotifications() {
    try {
      console.log('🧪 Testing admin maintenance notifications...');
      
      // Get all admin users
      const adminQuery = query(collection(db, 'users'), where('role', '==', 'admin'));
      const adminSnapshot = await getDocs(adminQuery);
      
      if (adminSnapshot.empty) {
        console.log('❌ No admin users found. Please create an admin user first.');
        return { success: false, error: 'No admin users found' };
      }
      
      const admins = adminSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      console.log(`✅ Found ${admins.length} admin users:`, admins.map(a => a.email));
      
      // Create a test maintenance request
      const testMaintenance = {
        id: 'test-maintenance-' + Date.now(),
        tenantId: 'test-tenant-id',
        tenantName: 'Test Tenant',
        status: 'Pending',
        issueType: 'Plumbing',
        priority: 'Medium',
        apartmentNumber: 'Apt 101'
      };
      
      // Test admin maintenance notification
      const notificationResult = await autoCreateNotifications.onMaintenanceUpdate(
        testMaintenance, 
        null // previous status (new request)
      );
      
      console.log(`✅ Created ${notificationResult.length} maintenance notifications for admins`);
      
      return { 
        success: true, 
        adminCount: admins.length,
        notificationCount: notificationResult.length,
        message: `Maintenance notifications sent to ${admins.length} admin(s)`
      };
      
    } catch (error) {
      console.error('❌ Error testing maintenance notifications:', error);
      return { success: false, error: error.message };
    }
  },

  // Clean up notifications with null IDs
  async cleanupNullIdNotifications() {
    try {
      console.log('🧹 Cleaning up notifications with null IDs...');
      
      const { collection, query, where, getDocs, updateDoc, doc } = await import('firebase/firestore');
      const { db } = await import('./config');
      
      // Get all notifications with null IDs
      const nullIdQuery = query(collection(db, 'notifications'), where('id', '==', null));
      const nullIdSnapshot = await getDocs(nullIdQuery);
      
      if (nullIdSnapshot.empty) {
        console.log('✅ No notifications with null IDs found');
        return { success: true, message: 'No cleanup needed' };
      }
      
      console.log(`🔧 Found ${nullIdSnapshot.docs.length} notifications with null IDs`);
      
      // Update each notification with its document ID
      const updatePromises = nullIdSnapshot.docs.map(docSnapshot => {
        return updateDoc(doc(db, 'notifications', docSnapshot.id), {
          id: docSnapshot.id
        });
      });
      
      await Promise.all(updatePromises);
      
      console.log(`✅ Successfully updated ${nullIdSnapshot.docs.length} notifications`);
      
      return { 
        success: true, 
        updatedCount: nullIdSnapshot.docs.length,
        message: `Cleaned up ${nullIdSnapshot.docs.length} notifications`
      };
      
    } catch (error) {
      console.error('❌ Error cleaning up notifications:', error);
      return { success: false, error: error.message };
    }
  },

  // Run all tests
  async runAllTests() {
    console.log('🚀 Starting admin notification tests...');
    
    // First, clean up any existing notifications with null IDs
    const cleanupResult = await this.cleanupNullIdNotifications();
    console.log('🧹 Cleanup result:', cleanupResult);
    
    const results = {
      cleanup: cleanupResult,
      permissions: await this.testNotificationPermissions(),
      payment: await this.testPaymentNotifications(),
      message: await this.testMessageNotifications(),
      maintenance: await this.testMaintenanceNotifications()
    };
    
    console.log('📊 Test Results:', results);
    
    const allPassed = Object.values(results).every(result => result.success);
    
    if (allPassed) {
      console.log('✅ All admin notification tests passed!');
    } else {
      console.log('❌ Some tests failed. Check the results above.');
    }
    
    return {
      success: allPassed,
      results,
      summary: allPassed ? 'All admin notifications are working properly' : 'Some admin notifications need attention'
    };
  }
};

// Usage instructions
export const adminNotificationTestInstructions = `
To test admin notifications:

1. Make sure you have at least one admin user in your database
2. Run the test:
   import { testAdminNotifications } from './firebase/testAdminNotifications';
   testAdminNotifications.runAllTests();

3. Check the browser console for detailed results

4. Login as an admin user and check the notifications tab to see the test notifications

The tests will verify:
- Payment notifications when payments are marked as Paid/Overdue/Cancelled
- Message notifications when messages are sent to admins
- Maintenance notifications when new maintenance requests are created

Note: This creates test notifications in your database.
`; 