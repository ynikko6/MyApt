import { backupService } from './backupService';
import { auth, db } from './config';
import { doc, getDoc } from 'firebase/firestore';

// Test admin authentication and permissions
const testAdminAuth = async () => {
  try {
    console.log('🔐 Testing admin authentication...');
    
    if (!auth.currentUser) {
      console.error('❌ No user is currently authenticated');
      return false;
    }
    
    console.log('👤 Current user:', auth.currentUser.uid);
    
    // Check if user document exists and has admin role
    const userDoc = await getDoc(doc(db, 'users', auth.currentUser.uid));
    
    if (!userDoc.exists()) {
      console.error('❌ User document does not exist');
      return false;
    }
    
    const userData = userDoc.data();
    console.log('📋 User data:', userData);
    
    if (userData.role !== 'admin') {
      console.error('❌ User is not an admin. Current role:', userData.role);
      return false;
    }
    
    console.log('✅ User is authenticated as admin');
    return true;
    
  } catch (error) {
    console.error('❌ Error checking admin authentication:', error);
    return false;
  }
};

// Test backup service with admin check
const testBackupServiceWithAuth = async () => {
  console.log('🚀 Starting backup service test with authentication check...');
  
  // First check admin authentication
  const isAdmin = await testAdminAuth();
  if (!isAdmin) {
    console.error('❌ Cannot proceed - user is not authenticated as admin');
    return;
  }
  
  // Test system health
  console.log('\n📊 Testing system health...');
  const healthResult = await backupService.getSystemHealth();
  if (healthResult.success) {
    console.log('✅ System health check successful');
    console.log('📈 Total documents:', healthResult.data.totalDocuments);
    console.log('📋 Collections:', Object.keys(healthResult.data.collections));
  } else {
    console.error('❌ System health check failed:', healthResult.error);
  }
  
  // Test creating a backup
  console.log('\n💾 Testing backup creation...');
  const backupResult = await backupService.createBackup('Test Backup');
  if (backupResult.success) {
    console.log('✅ Backup created successfully');
    console.log('🆔 Backup ID:', backupResult.backupId);
    console.log('📊 Documents backed up:', backupResult.documentCount);
    
    // Test getting all backups
    console.log('\n📋 Testing get all backups...');
    const allBackupsResult = await backupService.getAllBackups();
    if (allBackupsResult.success) {
      console.log('✅ Retrieved all backups');
      console.log('📊 Number of backups:', allBackupsResult.data.length);
    } else {
      console.error('❌ Failed to get backups:', allBackupsResult.error);
    }
    
    // Test restore history
    console.log('\n📜 Testing restore history...');
    const historyResult = await backupService.getRestoreHistory();
    if (historyResult.success) {
      console.log('✅ Retrieved restore history');
      console.log('📊 Number of restore records:', historyResult.data.length);
    } else {
      console.error('❌ Failed to get restore history:', historyResult.error);
    }
    
    // Test restore
    console.log('\n🔄 Testing restore...');
    const restoreResult = await backupService.restoreFromBackup(backupResult.backupId, {
      collections: ['users', 'apartments']
    });
    if (restoreResult.success) {
      console.log('✅ Restore successful');
      console.log('📊 Restored documents:', restoreResult.totalRestored);
    } else {
      console.error('❌ Restore failed:', restoreResult.error);
    }
    
    // Clean up - delete test backup
    console.log('\n🗑️ Cleaning up test backup...');
    const deleteResult = await backupService.deleteBackup(backupResult.backupId);
    if (deleteResult.success) {
      console.log('✅ Test backup deleted successfully');
    } else {
      console.error('❌ Failed to delete test backup:', deleteResult.error);
    }
    
  } else {
    console.error('❌ Backup creation failed:', backupResult.error);
  }
  
  console.log('\n🏁 Backup service test completed');
};

// Export the test function
export { testBackupServiceWithAuth, testAdminAuth };

// Run the test if this file is executed directly
if (typeof window !== 'undefined') {
  // Make it available globally for testing in browser console
  window.testBackupServiceWithAuth = testBackupServiceWithAuth;
  window.testAdminAuth = testAdminAuth;
} 