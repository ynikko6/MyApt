import { messageService } from './messageService';
import { db } from './config';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

// Test script for messaging functionality
export const testMessaging = {
  // Create test users for messaging
  async createTestUsers() {
    try {
      console.log('Creating test users...');
      
      // Create test admin
      const adminData = {
        email: 'admin@test.com',
        displayName: 'Test Admin',
        role: 'admin',
        createdAt: serverTimestamp()
      };
      
      const adminRef = await addDoc(collection(db, 'users'), adminData);
      console.log('Test admin created with ID:', adminRef.id);
      
      // Create test tenant
      const tenantData = {
        email: 'tenant@test.com',
        displayName: 'Test Tenant',
        role: 'tenant',
        createdAt: serverTimestamp()
      };
      
      const tenantRef = await addDoc(collection(db, 'users'), tenantData);
      console.log('Test tenant created with ID:', tenantRef.id);
      
      return {
        adminId: adminRef.id,
        tenantId: tenantRef.id
      };
    } catch (error) {
      console.error('Error creating test users:', error);
      throw error;
    }
  },

  // Send test messages
  async sendTestMessages(adminId, tenantId) {
    try {
      console.log('Sending test messages...');
      
      // Admin sends message to tenant
      await messageService.sendMessage(
        adminId,
        tenantId,
        'Hello! This is a test message from admin to tenant.',
        'Test Admin',
        'admin',
        'Test Tenant',
        'tenant'
      );
      
      console.log('Admin message sent');
      
      // Wait a bit
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Tenant sends message to admin
      await messageService.sendMessage(
        tenantId,
        adminId,
        'Hi admin! This is a test message from tenant to admin.',
        'Test Tenant',
        'tenant',
        'Test Admin',
        'admin'
      );
      
      console.log('Tenant message sent');
      
      // Wait a bit
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Admin sends another message
      await messageService.sendMessage(
        adminId,
        tenantId,
        'Thanks for the message! How can I help you today?',
        'Test Admin',
        'admin',
        'Test Tenant',
        'tenant'
      );
      
      console.log('Second admin message sent');
      
    } catch (error) {
      console.error('Error sending test messages:', error);
      throw error;
    }
  },

  // Run complete test
  async runTest() {
    try {
      console.log('Starting messaging test...');
      
      // Create test users
      const { adminId, tenantId } = await this.createTestUsers();
      
      // Send test messages
      await this.sendTestMessages(adminId, tenantId);
      
      console.log('Messaging test completed successfully!');
      console.log('Test admin ID:', adminId);
      console.log('Test tenant ID:', tenantId);
      
      return { adminId, tenantId };
    } catch (error) {
      console.error('Messaging test failed:', error);
      throw error;
    }
  }
};

// Usage instructions
export const testInstructions = `
To test the messaging functionality:

1. Run the test to create sample users and messages:
   import { testMessaging } from './firebase/testMessaging';
   testMessaging.runTest();

2. Login with test credentials:
   - Admin: admin@test.com
   - Tenant: tenant@test.com

3. Navigate to Message Center to see the test conversation

4. Try sending new messages between admin and tenant accounts

Note: This creates test data in your Firebase database.
`;

export default testMessaging; 