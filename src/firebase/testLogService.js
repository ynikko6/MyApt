import { 
  createLog, 
  getLogs, 
  subscribeToLogs, 
  LOG_TYPES, 
  LOG_PRIORITIES,
  logHelpers,
  autoCreateLogs
} from './logService';

// Test the logging system
export const testLogService = async () => {
  console.log('🧪 Testing Log Service...');
  
  try {
    // Test 1: Create a simple log entry
    console.log('\n📝 Test 1: Creating simple log entry...');
    const simpleLogResult = await createLog({
      type: LOG_TYPES.SYSTEM_HEALTH_CHECK,
      message: 'Test system health check',
      priority: LOG_PRIORITIES.LOW,
      performedBy: 'test-user',
      data: {
        testData: 'This is test data',
        timestamp: new Date().toISOString()
      }
    });
    
    if (simpleLogResult.success) {
      console.log('✅ Simple log created successfully:', simpleLogResult.logId);
    } else {
      console.error('❌ Failed to create simple log:', simpleLogResult.error);
    }
    
    // Test 2: Create user-related logs
    console.log('\n👤 Test 2: Creating user-related logs...');
    const userData = {
      uid: 'test-user-123',
      email: 'test@example.com',
      role: 'tenant'
    };
    
    const userLogResult = await logHelpers.createUserLog(
      LOG_TYPES.USER_CREATED,
      userData,
      'test-admin'
    );
    
    if (userLogResult.success) {
      console.log('✅ User log created successfully:', userLogResult.logId);
    } else {
      console.error('❌ Failed to create user log:', userLogResult.error);
    }
    
    // Test 3: Create payment-related logs
    console.log('\n💰 Test 3: Creating payment-related logs...');
    const paymentData = {
      id: 'test-payment-123',
      amount: 5000,
      status: 'Paid',
      tenantName: 'John Doe'
    };
    
    const paymentLogResult = await logHelpers.createPaymentLog(
      LOG_TYPES.PAYMENT_CREATED,
      paymentData,
      'test-admin'
    );
    
    if (paymentLogResult.success) {
      console.log('✅ Payment log created successfully:', paymentLogResult.logId);
    } else {
      console.error('❌ Failed to create payment log:', paymentLogResult.error);
    }
    
    // Test 4: Create maintenance-related logs
    console.log('\n🔧 Test 4: Creating maintenance-related logs...');
    const maintenanceData = {
      id: 'test-maintenance-123',
      issueType: 'Plumbing',
      status: 'Pending',
      tenantName: 'Jane Smith'
    };
    
    const maintenanceLogResult = await logHelpers.createMaintenanceLog(
      LOG_TYPES.MAINTENANCE_CREATED,
      maintenanceData,
      'test-admin'
    );
    
    if (maintenanceLogResult.success) {
      console.log('✅ Maintenance log created successfully:', maintenanceLogResult.logId);
    } else {
      console.error('❌ Failed to create maintenance log:', maintenanceLogResult.error);
    }
    
    // Test 5: Create system-related logs
    console.log('\n⚙️ Test 5: Creating system-related logs...');
    const systemData = {
      name: 'Test Backup',
      documentCount: 150,
      healthScore: 95
    };
    
    const systemLogResult = await logHelpers.createSystemLog(
      LOG_TYPES.BACKUP_CREATED,
      systemData,
      'test-admin'
    );
    
    if (systemLogResult.success) {
      console.log('✅ System log created successfully:', systemLogResult.logId);
    } else {
      console.error('❌ Failed to create system log:', systemLogResult.error);
    }
    
    // Test 6: Test auto-create logs
    console.log('\n🤖 Test 6: Testing auto-create logs...');
    const autoUserResult = await autoCreateLogs.onUserChange(
      { uid: 'auto-test-user', email: 'auto@example.com', role: 'admin' },
      'created',
      'auto-system'
    );
    
    if (autoUserResult?.success) {
      console.log('✅ Auto user log created successfully');
    } else {
      console.error('❌ Failed to create auto user log:', autoUserResult?.error);
    }
    
    const autoPaymentResult = await autoCreateLogs.onPaymentChange(
      { id: 'auto-payment-123', amount: 3000, status: 'Pending', tenantName: 'Auto Tenant' },
      'created',
      'auto-system'
    );
    
    if (autoPaymentResult?.success) {
      console.log('✅ Auto payment log created successfully');
    } else {
      console.error('❌ Failed to create auto payment log:', autoPaymentResult?.error);
    }
    
    // Test 7: Fetch logs
    console.log('\n📋 Test 7: Fetching logs...');
    const fetchResult = await getLogs({ limit: 10 });
    
    if (fetchResult.success) {
      console.log(`✅ Successfully fetched ${fetchResult.logs.length} logs`);
      console.log('📊 Log types found:', [...new Set(fetchResult.logs.map(log => log.type))]);
      console.log('📊 Priority levels found:', [...new Set(fetchResult.logs.map(log => log.priority))]);
      
      // Show first few logs
      fetchResult.logs.slice(0, 3).forEach((log, index) => {
        console.log(`\n📝 Log ${index + 1}:`);
        console.log(`   Type: ${log.type}`);
        console.log(`   Message: ${log.message}`);
        console.log(`   Priority: ${log.priority}`);
        console.log(`   Timestamp: ${log.timestamp?.seconds ? new Date(log.timestamp.seconds * 1000).toLocaleString() : 'Unknown'}`);
      });
    } else {
      console.error('❌ Failed to fetch logs:', fetchResult.error);
    }
    
    // Test 8: Test real-time subscription
    console.log('\n🔄 Test 8: Testing real-time subscription...');
    let subscriptionActive = false;
    
    const unsubscribe = subscribeToLogs((logs) => {
      if (!subscriptionActive) {
        console.log('✅ Real-time subscription working');
        subscriptionActive = true;
      }
      console.log(`📡 Real-time update: ${logs.length} logs received`);
    }, { limit: 5 });
    
    // Wait a moment for subscription to activate
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Create one more log to trigger real-time update
    await createLog({
      type: LOG_TYPES.SYSTEM_HEALTH_CHECK,
      message: 'Real-time test log',
      priority: LOG_PRIORITIES.MEDIUM,
      performedBy: 'test-user'
    });
    
    // Wait for real-time update
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Clean up subscription
    unsubscribe();
    console.log('✅ Real-time subscription test completed');
    
    console.log('\n🎉 Log Service Test Completed Successfully!');
    return { success: true };
    
  } catch (error) {
    console.error('❌ Log Service Test Failed:', error);
    return { success: false, error: error.message };
  }
};

// Test specific log types
export const testSpecificLogTypes = async () => {
  console.log('🧪 Testing Specific Log Types...');
  
  const testCases = [
    {
      type: LOG_TYPES.USER_LOGIN,
      data: { uid: 'login-test', email: 'login@example.com', role: 'tenant' },
      action: 'login'
    },
    {
      type: LOG_TYPES.PAYMENT_STATUS_CHANGED,
      data: { id: 'status-test', amount: 2000, status: 'Overdue', tenantName: 'Status Test' },
      action: 'status_changed'
    },
    {
      type: LOG_TYPES.MAINTENANCE_COMPLETED,
      data: { id: 'complete-test', issueType: 'Electrical', status: 'Completed', tenantName: 'Complete Test' },
      action: 'completed'
    },
    {
      type: LOG_TYPES.SYSTEM_ERROR,
      data: { error: 'Test system error', component: 'test-component' },
      action: 'error'
    }
  ];
  
  for (const testCase of testCases) {
    console.log(`\n📝 Testing ${testCase.type}...`);
    
    let result;
    switch (testCase.type) {
      case LOG_TYPES.USER_LOGIN:
        result = await autoCreateLogs.onUserChange(testCase.data, testCase.action, 'test-user');
        break;
      case LOG_TYPES.PAYMENT_STATUS_CHANGED:
        result = await autoCreateLogs.onPaymentChange(testCase.data, testCase.action, 'test-user');
        break;
      case LOG_TYPES.MAINTENANCE_COMPLETED:
        result = await autoCreateLogs.onMaintenanceChange(testCase.data, testCase.action, 'test-user');
        break;
      case LOG_TYPES.SYSTEM_ERROR:
        result = await autoCreateLogs.onSystemOperation(testCase.data, testCase.action, 'test-user');
        break;
    }
    
    if (result?.success) {
      console.log(`✅ ${testCase.type} test passed`);
    } else {
      console.error(`❌ ${testCase.type} test failed:`, result?.error);
    }
  }
  
  console.log('\n🎉 Specific Log Types Test Completed!');
};

// Run tests if this file is executed directly
if (typeof window !== 'undefined') {
  // Browser environment - expose test functions
  window.testLogService = testLogService;
  window.testSpecificLogTypes = testSpecificLogTypes;
} 