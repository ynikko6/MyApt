# Logging System Setup and Documentation

## Overview

The logging system provides comprehensive tracking of all major system events in real-time. It automatically creates log entries for user actions, payment operations, maintenance requests, system operations, and more. The logs are stored in Firestore and displayed in a modern, filterable interface.

## Features

### 🔍 Real-time Logging
- Automatic log creation for all major system events
- Real-time updates in the logs interface
- Live filtering and search capabilities

### 📊 Comprehensive Event Tracking
- **User Events**: Registration, login, logout, updates, deletions
- **Payment Events**: Creation, updates, status changes, deletions
- **Maintenance Events**: Requests, updates, completions, deletions
- **System Events**: Backups, restores, data clearing, health checks
- **Apartment Events**: Creation, updates, occupancy changes
- **Notification Events**: Creation, reading, system notifications

### 🎨 Modern UI
- Clean, responsive design
- Priority-based color coding
- Type-specific icons
- Detailed modal views
- Advanced filtering options

### 🔒 Security
- Admin-only access to logs
- Secure Firestore rules
- Audit trail for all operations

## System Architecture

### Core Components

1. **Log Service** (`src/firebase/logService.js`)
   - Main logging functionality
   - Log creation and retrieval
   - Real-time subscriptions
   - Helper functions for different log types

2. **Logs Page** (`src/pages/logs/Logs.jsx`)
   - User interface for viewing logs
   - Real-time updates
   - Filtering and search
   - Detailed log views

3. **Integration Points**
   - Services integration for automatic logging
   - Firestore security rules
   - Notification system integration

### Log Types

```javascript
// User-related logs
USER_CREATED, USER_UPDATED, USER_DELETED, USER_LOGIN, USER_LOGOUT

// Apartment-related logs
APARTMENT_CREATED, APARTMENT_UPDATED, APARTMENT_DELETED, 
APARTMENT_OCCUPIED, APARTMENT_VACATED

// Payment-related logs
PAYMENT_CREATED, PAYMENT_UPDATED, PAYMENT_DELETED, 
PAYMENT_STATUS_CHANGED, PAYMENT_OVERDUE, LATE_FEE_APPLIED

// Maintenance-related logs
MAINTENANCE_CREATED, MAINTENANCE_UPDATED, MAINTENANCE_DELETED,
MAINTENANCE_STATUS_CHANGED, MAINTENANCE_COMPLETED

// System-related logs
BACKUP_CREATED, BACKUP_DELETED, RESTORE_PERFORMED, DATA_CLEARED,
SYSTEM_HEALTH_CHECK, SYSTEM_ERROR, SYSTEM_WARNING
```

### Priority Levels

- **Critical** (Red): System errors, data clearing, critical failures
- **High** (Orange): User deletions, payment issues, maintenance problems
- **Medium** (Blue): User creation, payment creation, maintenance requests
- **Low** (Green): User updates, system health checks, routine operations

## Setup Instructions

### 1. Firestore Security Rules

The logs collection is protected by admin-only access rules:

```javascript
// Logs collection - admin only access
match /logs/{logId} {
  allow read, write, delete: if request.auth != null && isAdmin();
}

// Allow listing logs - admin only
match /logs/{document=**} {
  allow list: if request.auth != null && isAdmin();
}
```

### 2. Service Integration

The logging system is automatically integrated into existing services:

#### User Operations
```javascript
// In authService.register()
await autoCreateLogs.onUserChange(completeUser, 'created', 'system');

// In authService.login()
await autoCreateLogs.onUserChange(completeUser, 'login', 'system');
```

#### Payment Operations
```javascript
// In paymentService.addPayment()
await autoCreateLogs.onPaymentChange(paymentWithId, 'created', 'system');

// In paymentService.updatePayment()
await autoCreateLogs.onPaymentChange(updatedPaymentData, 'updated', 'system');

// In paymentService.deletePayment()
await autoCreateLogs.onPaymentChange(deletedPaymentData, 'deleted', 'system');
```

#### Maintenance Operations
```javascript
// In maintenanceService.addMaintenance()
await autoCreateLogs.onMaintenanceChange(newMaintenanceData, 'created', 'system');

// In maintenanceService.updateMaintenance()
await autoCreateLogs.onMaintenanceChange(updatedMaintenanceData, 'updated', 'system');

// In maintenanceService.deleteMaintenance()
await autoCreateLogs.onMaintenanceChange(deletedMaintenanceData, 'deleted', 'system');
```

#### System Operations
```javascript
// In backupService.createBackup()
await autoCreateLogs.onSystemOperation(notificationData, 'backup_created', 'system');

// In backupService.deleteBackup()
await autoCreateLogs.onSystemOperation(notificationData, 'backup_deleted', 'system');

// In backupService.restoreFromBackup()
await autoCreateLogs.onSystemOperation(logData, 'restore_performed', 'system');

// In backupService.clearData()
await autoCreateLogs.onSystemOperation(logData, 'data_cleared', 'system');
```

## Usage

### Viewing Logs

1. Navigate to the **Logs** page in the admin dashboard
2. Logs are displayed in real-time with the most recent first
3. Use filters to narrow down results:
   - **Search**: Search by message content, tenant name, or user email
   - **Type**: Filter by specific log types
   - **Priority**: Filter by priority levels
   - **Clear Filters**: Reset all filters

### Log Details

Click on any log entry to view detailed information:
- Full message
- Log type and priority
- Timestamp
- Performed by (if available)
- Additional data (JSON format)

### Real-time Updates

The logs page automatically updates when new logs are created:
- New logs appear at the top
- No page refresh required
- Live filtering works with new data

## Testing

### Manual Testing

1. **Create Test Logs**:
   ```javascript
   // In browser console
   await window.testLogService();
   await window.testSpecificLogTypes();
   ```

2. **Test Real-time Updates**:
   - Open the logs page
   - Create a new payment or maintenance request
   - Watch for the new log entry to appear

3. **Test Filtering**:
   - Use different filter combinations
   - Verify search functionality
   - Test priority filtering

### Automated Testing

The test script (`testLogService.js`) provides comprehensive testing:
- Log creation for all types
- Real-time subscription testing
- Data retrieval testing
- Error handling verification

## Troubleshooting

### Common Issues

1. **"Missing or insufficient permissions"**
   - Ensure user has admin role
   - Check Firestore security rules
   - Verify logs collection exists

2. **Logs not appearing in real-time**
   - Check browser console for errors
   - Verify Firestore connection
   - Ensure subscription is active

3. **Filter not working**
   - Check filter syntax
   - Verify log data structure
   - Clear filters and try again

### Debug Commands

```javascript
// Check logs collection
const logs = await getLogs({ limit: 10 });
console.log('Recent logs:', logs);

// Test log creation
const result = await createLog({
  type: 'system_health_check',
  message: 'Test log',
  priority: 'low'
});
console.log('Test result:', result);

// Check real-time subscription
const unsubscribe = subscribeToLogs((logs) => {
  console.log('Real-time update:', logs.length);
});
```

## Performance Considerations

### Optimization

1. **Limit Results**: Default limit of 100 logs per query
2. **Efficient Filtering**: Server-side filtering where possible
3. **Real-time Updates**: Optimized subscription with limits
4. **Lazy Loading**: Load more logs on demand

### Monitoring

- Monitor logs collection size
- Check for excessive log creation
- Review log retention policies
- Monitor Firestore usage

## Future Enhancements

### Planned Features

1. **Log Export**: Export logs to CSV/JSON
2. **Advanced Analytics**: Log analysis and reporting
3. **Custom Alerts**: Alert on specific log patterns
4. **Log Retention**: Automatic log cleanup
5. **Audit Reports**: Detailed audit trails

### Integration Opportunities

1. **Email Notifications**: Send log summaries via email
2. **Slack Integration**: Post critical logs to Slack
3. **Dashboard Widgets**: Log statistics on main dashboard
4. **API Endpoints**: External log access

## Security Best Practices

1. **Admin Access Only**: Logs are restricted to admin users
2. **Audit Trail**: All admin actions are logged
3. **Data Privacy**: Sensitive data is not logged
4. **Access Control**: Firestore rules prevent unauthorized access

## Support

For issues or questions about the logging system:
1. Check the troubleshooting section
2. Review Firestore security rules
3. Test with the provided test scripts
4. Check browser console for errors

The logging system provides comprehensive visibility into system operations while maintaining security and performance standards. 