import { 
  createLog, 
  getLogs, 
  LOG_TYPES, 
  LOG_PRIORITIES,
  logHelpers,
  autoCreateLogs
} from './logService';

// Test all logging integrations
export const testAllLogging = async () => {
  console.log('🧪 Testing All Logging Integrations...');
  
  const results = {
    userLogs: [],
    paymentLogs: [],
    maintenanceLogs: [],
    systemLogs: [],
    apartmentLogs: []
  };
  
  try {
    // Test 1: User Operations
    console.log('\n👤 Test 1: User Operations...');
    
    const userData = {
      uid: 'test-user-123',
      email: 'test@example.com',
      role: 'tenant',
      fullName: 'Test User'
    };
    
    // Test user creation
    const userCreated = await autoCreateLogs.onUserChange(userData, 'created', 'test-admin');
    if (userCreated?.success) {
      results.userLogs.push('✅ User Created');
      console.log('✅ User creation log created');
    } else {
      results.userLogs.push('❌ User Created Failed');
      console.error('❌ User creation log failed:', userCreated?.error);
    }
    
    // Test user update
    const userUpdated = await autoCreateLogs.onUserChange(userData, 'updated', 'test-admin');
    if (userUpdated?.success) {
      results.userLogs.push('✅ User Updated');
      console.log('✅ User update log created');
    } else {
      results.userLogs.push('❌ User Updated Failed');
      console.error('❌ User update log failed:', userUpdated?.error);
    }
    
    // Test user deletion
    const userDeleted = await autoCreateLogs.onUserChange(userData, 'deleted', 'test-admin');
    if (userDeleted?.success) {
      results.userLogs.push('✅ User Deleted');
      console.log('✅ User deletion log created');
    } else {
      results.userLogs.push('❌ User Deleted Failed');
      console.error('❌ User deletion log failed:', userDeleted?.error);
    }
    
    // Test 2: Payment Operations
    console.log('\n💰 Test 2: Payment Operations...');
    
    const paymentData = {
      id: 'test-payment-123',
      amount: 5000,
      status: 'Pending',
      tenantName: 'John Doe',
      tenantId: 'tenant-123'
    };
    
    // Test payment creation
    const paymentCreated = await autoCreateLogs.onPaymentChange(paymentData, 'created', 'test-admin');
    if (paymentCreated?.success) {
      results.paymentLogs.push('✅ Payment Created');
      console.log('✅ Payment creation log created');
    } else {
      results.paymentLogs.push('❌ Payment Created Failed');
      console.error('❌ Payment creation log failed:', paymentCreated?.error);
    }
    
    // Test payment update
    const paymentUpdated = await autoCreateLogs.onPaymentChange(paymentData, 'updated', 'test-admin');
    if (paymentUpdated?.success) {
      results.paymentLogs.push('✅ Payment Updated');
      console.log('✅ Payment update log created');
    } else {
      results.paymentLogs.push('❌ Payment Updated Failed');
      console.error('❌ Payment update log failed:', paymentUpdated?.error);
    }
    
    // Test payment status change
    const paymentStatusChanged = await autoCreateLogs.onPaymentChange(paymentData, 'status_changed', 'test-admin');
    if (paymentStatusChanged?.success) {
      results.paymentLogs.push('✅ Payment Status Changed');
      console.log('✅ Payment status change log created');
    } else {
      results.paymentLogs.push('❌ Payment Status Changed Failed');
      console.error('❌ Payment status change log failed:', paymentStatusChanged?.error);
    }
    
    // Test 3: Maintenance Operations
    console.log('\n🔧 Test 3: Maintenance Operations...');
    
    const maintenanceData = {
      id: 'test-maintenance-123',
      issueType: 'Plumbing',
      status: 'Pending',
      tenantName: 'Jane Smith',
      requestedBy: 'tenant-456'
    };
    
    // Test maintenance creation
    const maintenanceCreated = await autoCreateLogs.onMaintenanceChange(maintenanceData, 'created', 'test-admin');
    if (maintenanceCreated?.success) {
      results.maintenanceLogs.push('✅ Maintenance Created');
      console.log('✅ Maintenance creation log created');
    } else {
      results.maintenanceLogs.push('❌ Maintenance Created Failed');
      console.error('❌ Maintenance creation log failed:', maintenanceCreated?.error);
    }
    
    // Test maintenance update
    const maintenanceUpdated = await autoCreateLogs.onMaintenanceChange(maintenanceData, 'updated', 'test-admin');
    if (maintenanceUpdated?.success) {
      results.maintenanceLogs.push('✅ Maintenance Updated');
      console.log('✅ Maintenance update log created');
    } else {
      results.maintenanceLogs.push('❌ Maintenance Updated Failed');
      console.error('❌ Maintenance update log failed:', maintenanceUpdated?.error);
    }
    
    // Test maintenance completion
    const maintenanceCompleted = await autoCreateLogs.onMaintenanceChange(maintenanceData, 'completed', 'test-admin');
    if (maintenanceCompleted?.success) {
      results.maintenanceLogs.push('✅ Maintenance Completed');
      console.log('✅ Maintenance completion log created');
    } else {
      results.maintenanceLogs.push('❌ Maintenance Completed Failed');
      console.error('❌ Maintenance completion log failed:', maintenanceCompleted?.error);
    }
    
    // Test 4: Apartment Operations
    console.log('\n🏠 Test 4: Apartment Operations...');
    
    const apartmentData = {
      id: 'test-apartment-123',
      unitNumber: 'A101',
      status: 'Available',
      floor: 1
    };
    
    // Test apartment creation
    const apartmentCreated = await autoCreateLogs.onApartmentChange(apartmentData, 'created', 'test-admin');
    if (apartmentCreated?.success) {
      results.apartmentLogs.push('✅ Apartment Created');
      console.log('✅ Apartment creation log created');
    } else {
      results.apartmentLogs.push('❌ Apartment Created Failed');
      console.error('❌ Apartment creation log failed:', apartmentCreated?.error);
    }
    
    // Test apartment update
    const apartmentUpdated = await autoCreateLogs.onApartmentChange(apartmentData, 'updated', 'test-admin');
    if (apartmentUpdated?.success) {
      results.apartmentLogs.push('✅ Apartment Updated');
      console.log('✅ Apartment update log created');
    } else {
      results.apartmentLogs.push('❌ Apartment Updated Failed');
      console.error('❌ Apartment update log failed:', apartmentUpdated?.error);
    }
    
    // Test 5: System Operations
    console.log('\n⚙️ Test 5: System Operations...');
    
    // Test backup creation
    const backupData = {
      name: 'Test Backup',
      documentCount: 150,
      totalDocuments: 150
    };
    const backupCreated = await autoCreateLogs.onSystemOperation(backupData, 'backup_created', 'test-admin');
    if (backupCreated?.success) {
      results.systemLogs.push('✅ Backup Created');
      console.log('✅ Backup creation log created');
    } else {
      results.systemLogs.push('❌ Backup Created Failed');
      console.error('❌ Backup creation log failed:', backupCreated?.error);
    }
    
    // Test restore performed
    const restoreData = {
      backupName: 'Test Backup',
      totalRestored: 150,
      collections: ['users', 'payments']
    };
    const restorePerformed = await autoCreateLogs.onSystemOperation(restoreData, 'restore_performed', 'test-admin');
    if (restorePerformed?.success) {
      results.systemLogs.push('✅ Restore Performed');
      console.log('✅ Restore performed log created');
    } else {
      results.systemLogs.push('❌ Restore Performed Failed');
      console.error('❌ Restore performed log failed:', restorePerformed?.error);
    }
    
    // Test data cleared
    const clearData = {
      totalCleared: 50,
      collections: ['test', 'temp']
    };
    const dataCleared = await autoCreateLogs.onSystemOperation(clearData, 'data_cleared', 'test-admin');
    if (dataCleared?.success) {
      results.systemLogs.push('✅ Data Cleared');
      console.log('✅ Data cleared log created');
    } else {
      results.systemLogs.push('❌ Data Cleared Failed');
      console.error('❌ Data cleared log failed:', dataCleared?.error);
    }
    
    // Test system error
    const systemError = await autoCreateLogs.logSystemError(
      new Error('Test system error'),
      'test-component',
      'test-admin'
    );
    if (systemError?.success) {
      results.systemLogs.push('✅ System Error');
      console.log('✅ System error log created');
    } else {
      results.systemLogs.push('❌ System Error Failed');
      console.error('❌ System error log failed:', systemError?.error);
    }
    
    // Test system warning
    const systemWarning = await autoCreateLogs.logSystemWarning(
      'Test system warning',
      'test-component',
      'test-admin'
    );
    if (systemWarning?.success) {
      results.systemLogs.push('✅ System Warning');
      console.log('✅ System warning log created');
    } else {
      results.systemLogs.push('❌ System Warning Failed');
      console.error('❌ System warning log failed:', systemWarning?.error);
    }
    
    // Test 6: Fetch and Display Results
    console.log('\n📋 Test 6: Fetching All Logs...');
    const fetchResult = await getLogs({ limit: 50 });
    
    if (fetchResult.success) {
      console.log(`✅ Successfully fetched ${fetchResult.logs.length} logs`);
      
      // Group logs by type
      const logsByType = {};
      fetchResult.logs.forEach(log => {
        if (!logsByType[log.type]) {
          logsByType[log.type] = [];
        }
        logsByType[log.type].push(log);
      });
      
      console.log('\n📊 Logs by Type:');
      Object.keys(logsByType).forEach(type => {
        console.log(`  ${type}: ${logsByType[type].length} logs`);
      });
      
      // Show recent logs
      console.log('\n📝 Recent Logs:');
      fetchResult.logs.slice(0, 5).forEach((log, index) => {
        console.log(`  ${index + 1}. ${log.type}: ${log.message}`);
      });
    } else {
      console.error('❌ Failed to fetch logs:', fetchResult.error);
    }
    
    // Summary
    console.log('\n🎉 All Logging Tests Completed!');
    console.log('\n📊 Test Results Summary:');
    
    Object.keys(results).forEach(category => {
      console.log(`\n${category.toUpperCase()}:`);
      results[category].forEach(result => {
        console.log(`  ${result}`);
      });
    });
    
    return {
      success: true,
      results,
      totalLogs: fetchResult.success ? fetchResult.logs.length : 0
    };
    
  } catch (error) {
    console.error('❌ Test failed:', error);
    return {
      success: false,
      error: error.message,
      results
    };
  }
};

// Test specific category
export const testCategory = async (category) => {
  console.log(`🧪 Testing ${category} logging...`);
  
  switch (category) {
    case 'users':
      return testUserLogging();
    case 'payments':
      return testPaymentLogging();
    case 'maintenance':
      return testMaintenanceLogging();
    case 'apartments':
      return testApartmentLogging();
    case 'system':
      return testSystemLogging();
    default:
      console.error('Unknown category:', category);
      return { success: false, error: 'Unknown category' };
  }
};

// Individual test functions
const testUserLogging = async () => {
  const userData = {
    uid: 'test-user-456',
    email: 'test2@example.com',
    role: 'admin',
    fullName: 'Test Admin'
  };
  
  const result = await autoCreateLogs.onUserChange(userData, 'created', 'test-admin');
  return result;
};

const testPaymentLogging = async () => {
  const paymentData = {
    id: 'test-payment-456',
    amount: 3000,
    status: 'Paid',
    tenantName: 'Test Tenant'
  };
  
  const result = await autoCreateLogs.onPaymentChange(paymentData, 'created', 'test-admin');
  return result;
};

const testMaintenanceLogging = async () => {
  const maintenanceData = {
    id: 'test-maintenance-456',
    issueType: 'Electrical',
    status: 'In Progress',
    tenantName: 'Test Tenant'
  };
  
  const result = await autoCreateLogs.onMaintenanceChange(maintenanceData, 'created', 'test-admin');
  return result;
};

const testApartmentLogging = async () => {
  const apartmentData = {
    id: 'test-apartment-456',
    unitNumber: 'B202',
    status: 'Occupied',
    floor: 2
  };
  
  const result = await autoCreateLogs.onApartmentChange(apartmentData, 'created', 'test-admin');
  return result;
};

const testSystemLogging = async () => {
  const systemData = {
    name: 'Test System Operation',
    documentCount: 100
  };
  
  const result = await autoCreateLogs.onSystemOperation(systemData, 'backup_created', 'test-admin');
  return result;
};

// Expose functions for browser console
if (typeof window !== 'undefined') {
  window.testAllLogging = testAllLogging;
  window.testCategory = testCategory;
} 