import { auth, db } from './config';
import { collection, getDocs, addDoc, serverTimestamp } from 'firebase/firestore';

// Simple debug function to test backup permissions step by step
export const debugBackupPermissions = async () => {
  console.log('🔍 Debugging backup permissions...');
  
  try {
    // Step 1: Check authentication
    console.log('1️⃣ Checking authentication...');
    if (!auth.currentUser) {
      console.error('❌ No user authenticated');
      return;
    }
    console.log('✅ User authenticated:', auth.currentUser.uid);
    
    // Step 2: Test reading from a collection
    console.log('2️⃣ Testing read permission from users collection...');
    try {
      const usersSnapshot = await getDocs(collection(db, 'users'));
      console.log('✅ Can read users collection:', usersSnapshot.size, 'documents');
    } catch (error) {
      console.error('❌ Cannot read users collection:', error.message);
      return;
    }
    
    // Step 3: Test reading from other collections
    console.log('3️⃣ Testing read permission from other collections...');
    const collections = ['apartments', 'payments', 'maintenance', 'notices', 'messages', 'notifications'];
    
    for (const collectionName of collections) {
      try {
        const snapshot = await getDocs(collection(db, collectionName));
        console.log(`✅ Can read ${collectionName}:`, snapshot.size, 'documents');
      } catch (error) {
        console.error(`❌ Cannot read ${collectionName}:`, error.message);
      }
    }
    
    // Step 4: Test writing to backups collection
    console.log('4️⃣ Testing write permission to backups collection...');
    try {
      const testBackup = {
        metadata: {
          name: 'Debug Test Backup',
          timestamp: serverTimestamp(),
          version: '1.0',
          collections: ['users'],
          totalDocuments: 1,
          createdBy: 'debug',
          description: 'Debug test backup',
          type: 'debug'
        },
        data: {
          users: []
        }
      };
      
      const backupRef = await addDoc(collection(db, 'backups'), testBackup);
      console.log('✅ Can write to backups collection. Created backup ID:', backupRef.id);
      
      // Clean up - delete the test backup
      console.log('5️⃣ Cleaning up test backup...');
      try {
        await backupRef.delete();
        console.log('✅ Test backup deleted successfully');
      } catch (deleteError) {
        console.error('❌ Cannot delete test backup:', deleteError.message);
      }
      
    } catch (error) {
      console.error('❌ Cannot write to backups collection:', error.message);
      console.error('Error details:', error);
    }
    
    console.log('🏁 Debug complete');
    
  } catch (error) {
    console.error('❌ Debug failed:', error);
  }
};

// Make it available globally
if (typeof window !== 'undefined') {
  window.debugBackupPermissions = debugBackupPermissions;
} 