import { initializeNotifications, createTestNotification, clearAllNotifications } from './initNotifications';

// Test the notification system
export const testNotificationSystem = async () => {
  console.log('🧪 Testing Notification System...');
  
  try {
    // Initialize notifications
    console.log('📝 Initializing notifications...');
    const initResult = await initializeNotifications();
    console.log('✅ Initialization result:', initResult);
    
    // Test creating a specific notification
    console.log('📝 Creating test notification...');
    const testResult = await createTestNotification('sample-user-1', 'payment');
    console.log('✅ Test notification result:', testResult);
    
    return { success: true, message: 'Notification system test completed' };
    
  } catch (error) {
    console.error('❌ Notification system test failed:', error);
    return { success: false, error: error.message };
  }
};

// Function to run from browser console for testing
window.testNotifications = async () => {
  console.log('🧪 Running notification tests...');
  const result = await testNotificationSystem();
  console.log('📊 Test result:', result);
  return result;
};

// Function to clear all notifications (for testing)
window.clearNotifications = async () => {
  console.log('🗑️ Clearing all notifications...');
  const result = await clearAllNotifications();
  console.log('📊 Clear result:', result);
  return result;
};

// Function to initialize notifications (for testing)
window.initNotifications = async () => {
  console.log('📝 Initializing notifications...');
  const result = await initializeNotifications();
  console.log('📊 Init result:', result);
  return result;
}; 