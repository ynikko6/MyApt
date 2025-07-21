import { 
  collection, 
  addDoc, 
  serverTimestamp,
  getDocs,
  query,
  where
} from 'firebase/firestore';
import { db } from './config';
import { notificationHelpers, NOTIFICATION_TYPES, NOTIFICATION_PRIORITIES } from './notificationService';

// Initialize notifications collection with sample data
export const initializeNotifications = async () => {
  try {
    console.log('Initializing notifications collection...');
    
    // Check if notifications collection already has data
    const existingNotifications = await getDocs(collection(db, 'notifications'));
    
    if (!existingNotifications.empty) {
      console.log('Notifications collection already has data, skipping initialization');
      return { success: true, message: 'Notifications already initialized' };
    }
    
    // Get all users to create sample notifications
    const usersSnapshot = await getDocs(collection(db, 'users'));
    const users = usersSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    
    if (users.length === 0) {
      console.log('No users found, skipping notification initialization');
      return { success: true, message: 'No users found for notification initialization' };
    }
    
    const sampleNotifications = [];
    
    // Create sample notifications for each user
    for (const user of users) {
      // Sample system notification
      sampleNotifications.push({
        type: NOTIFICATION_TYPES.SYSTEM,
        recipientId: user.uid,
        title: 'Welcome to MyApt!',
        message: 'Welcome to your apartment management dashboard. You can now receive notifications for important updates.',
        data: {
          action: 'system_message'
        },
        priority: NOTIFICATION_PRIORITIES.MEDIUM,
        icon: 'info',
        createdAt: serverTimestamp(),
        read: false
      });
      
      // Sample payment notification for tenants
      if (user.role === 'tenant') {
        sampleNotifications.push({
          type: NOTIFICATION_TYPES.PAYMENT,
          recipientId: user.uid,
          title: 'Payment Reminder',
          message: 'Your monthly rent payment is due in 5 days. Please ensure timely payment to avoid late fees.',
          data: {
            action: 'view_payment'
          },
          priority: NOTIFICATION_PRIORITIES.HIGH,
          icon: 'payment',
          createdAt: serverTimestamp(),
          read: false
        });
      }
      
      // Sample maintenance notification for admins
      if (user.role === 'admin') {
        sampleNotifications.push({
          type: NOTIFICATION_TYPES.MAINTENANCE,
          recipientId: user.uid,
          title: 'Maintenance Request',
          message: 'A new maintenance request has been submitted for Apt 101. Please review and assign.',
          data: {
            action: 'view_maintenance'
          },
          priority: NOTIFICATION_PRIORITIES.MEDIUM,
          icon: 'maintenance',
          createdAt: serverTimestamp(),
          read: false
        });
      }
    }
    
    // Add all sample notifications to Firestore
    const batch = [];
    for (const notification of sampleNotifications) {
      const docRef = await addDoc(collection(db, 'notifications'), notification);
      batch.push(docRef);
    }
    
    console.log(`Successfully created ${sampleNotifications.length} sample notifications`);
    
    return { 
      success: true, 
      message: `Initialized ${sampleNotifications.length} notifications`,
      count: sampleNotifications.length
    };
    
  } catch (error) {
    console.error('Error initializing notifications:', error);
    return { 
      success: false, 
      error: error.message 
    };
  }
};

// Test function to create a specific notification
export const createTestNotification = async (userId, type = 'system') => {
  try {
    let notificationData;
    
    switch (type) {
      case 'message':
        notificationData = {
          type: NOTIFICATION_TYPES.MESSAGE,
          recipientId: userId,
          title: 'New Message',
          message: 'You have received a new message from the administrator.',
          data: {
            action: 'view_message'
          },
          priority: NOTIFICATION_PRIORITIES.MEDIUM,
          icon: 'message',
          createdAt: serverTimestamp(),
          read: false
        };
        break;
        
      case 'payment':
        notificationData = {
          type: NOTIFICATION_TYPES.PAYMENT,
          recipientId: userId,
          title: 'Payment Received',
          message: 'Your payment of ₱1,200 has been successfully processed.',
          data: {
            action: 'view_payment'
          },
          priority: NOTIFICATION_PRIORITIES.HIGH,
          icon: 'payment',
          createdAt: serverTimestamp(),
          read: false
        };
        break;
        
      case 'maintenance':
        notificationData = {
          type: NOTIFICATION_TYPES.MAINTENANCE,
          recipientId: userId,
          title: 'Maintenance Update',
          message: 'Your maintenance request has been assigned to a technician.',
          data: {
            action: 'view_maintenance'
          },
          priority: NOTIFICATION_PRIORITIES.MEDIUM,
          icon: 'maintenance',
          createdAt: serverTimestamp(),
          read: false
        };
        break;
        
      case 'late_fee':
        notificationData = {
          type: NOTIFICATION_TYPES.LATE_FEE,
          recipientId: userId,
          title: 'Late Fee Applied',
          message: 'A late fee of ₱50 has been applied to your account.',
          data: {
            action: 'view_payment'
          },
          priority: NOTIFICATION_PRIORITIES.HIGH,
          icon: 'warning',
          createdAt: serverTimestamp(),
          read: false
        };
        break;
        
      default:
        notificationData = {
          type: NOTIFICATION_TYPES.SYSTEM,
          recipientId: userId,
          title: 'System Notification',
          message: 'This is a test system notification.',
          data: {
            action: 'system_message'
          },
          priority: NOTIFICATION_PRIORITIES.MEDIUM,
          icon: 'info',
          createdAt: serverTimestamp(),
          read: false
        };
    }
    
    const docRef = await addDoc(collection(db, 'notifications'), notificationData);
    
    return { 
      success: true, 
      notificationId: docRef.id,
      message: `Test ${type} notification created successfully`
    };
    
  } catch (error) {
    console.error('Error creating test notification:', error);
    return { 
      success: false, 
      error: error.message 
    };
  }
};

// Function to clear all notifications (for testing)
export const clearAllNotifications = async () => {
  try {
    const notificationsSnapshot = await getDocs(collection(db, 'notifications'));
    
    const deletePromises = notificationsSnapshot.docs.map(doc => 
      deleteDoc(doc.ref)
    );
    
    await Promise.all(deletePromises);
    
    console.log(`Cleared ${notificationsSnapshot.docs.length} notifications`);
    
    return { 
      success: true, 
      message: `Cleared ${notificationsSnapshot.docs.length} notifications`
    };
    
  } catch (error) {
    console.error('Error clearing notifications:', error);
    return { 
      success: false, 
      error: error.message 
    };
  }
}; 