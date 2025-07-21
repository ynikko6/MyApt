# 🔄 Backup & Restore System Documentation

## 📋 Overview

The Apartment Management System now includes a comprehensive backup and restore system that allows administrators to:

- **Create manual backups** with custom names
- **Schedule automatic daily backups**
- **Restore from any previous backup** with granular control
- **Monitor system health** and collection statistics
- **Track restore history** for audit purposes

## 🏗️ System Architecture

### Collections Backed Up
The system backs up all major collections:
- `users` - User accounts and profiles
- `apartments` - Apartment information and assignments
- `payments` - Payment records and transactions
- `maintenance` - Maintenance requests and history
- `notices` - Notice board announcements
- `messages` - Admin-tenant communications
- `notifications` - System notifications

### Storage Location
All backups are stored in Firestore in two collections:
- `backups` - Contains backup data and metadata
- `restores` - Contains restore history and audit trail

## 🚀 Features

### 1. Manual Backup Creation
```javascript
// Create a backup with custom name
const result = await backupService.createBackup('Before System Update');

// Create automatic backup (uses date-based naming)
const result = await backupService.createBackup();
```

**Features:**
- Custom backup names for easy identification
- Automatic metadata generation (timestamp, document count, etc.)
- Progress tracking and error handling
- Backup type classification (manual/automatic)

### 2. Automatic Backup Scheduling
```javascript
// Schedule automatic daily backup
const result = await backupService.scheduleAutomaticBackup();
```

**Features:**
- Prevents duplicate daily backups
- Automatic naming: `Backup_YYYY-MM-DD`
- Runs once per day automatically
- Checks for existing backup before creating

### 3. Restore System
```javascript
// Restore with options
const result = await backupService.restoreFromBackup(backupId, {
  clearExisting: false,        // Clear existing data before restore
  collections: ['users', 'payments'], // Select specific collections
  dryRun: false               // Test restore without applying changes
});
```

**Restore Options:**
- **Clear Existing**: Remove current data before restore
- **Collection Selection**: Choose which collections to restore
- **Dry Run**: Test restore without making changes
- **Batch Operations**: Efficient bulk restore using Firestore batches

### 4. System Health Monitoring
```javascript
// Get system health statistics
const health = await backupService.getSystemHealth();
```

**Health Metrics:**
- Document count per collection
- System status (healthy/warning/error)
- Latest backup information
- Collection accessibility status

## 🎯 Usage Guide

### For Administrators

#### Creating a Backup
1. Navigate to **System Health** page
2. Click **"Create Backup"** button
3. Enter optional backup name (e.g., "Before Major Update")
4. Click **"Create Backup"**
5. Wait for confirmation message

#### Restoring from Backup
1. Navigate to **System Health** page
2. Click **"Restore"** button
3. Select backup from dropdown list
4. Configure restore options:
   - **Clear existing data**: Check to remove current data
   - **Collections to restore**: Select specific collections
   - **Dry run**: Check to test without applying changes
5. Click **"Restore"** button
6. Wait for completion confirmation

#### Monitoring System Health
1. Navigate to **System Health** page
2. View **System Health Overview** card
3. Check **Collection Health** table
4. Review **Available Backups** list
5. Monitor **Restore History**

### Backup Management

#### Viewing Backups
- All backups are listed in chronological order
- Each backup shows:
  - Name and type (manual/automatic)
  - Document count
  - Creation timestamp
  - Action buttons (restore/delete)

#### Deleting Backups
1. Find backup in the list
2. Click **delete icon** (🗑️)
3. Confirm deletion in popup
4. Backup is permanently removed

#### Restore History
- All restore operations are logged
- Shows backup name, restored by, document count, timestamp
- Useful for audit trails and troubleshooting

## 🔧 Technical Details

### Backup Data Structure
```javascript
{
  metadata: {
    name: "Backup_2025-01-15",
    timestamp: FirestoreTimestamp,
    version: "1.0",
    collections: ["users", "apartments", "payments", ...],
    totalDocuments: 150,
    createdBy: "system",
    description: "Automatic system backup",
    type: "automatic" // or "manual"
  },
  data: {
    users: [...],
    apartments: [...],
    payments: [...],
    // ... all collection data
  }
}
```

### Restore Record Structure
```javascript
{
  backupId: "backup_document_id",
  backupName: "Backup_2025-01-15",
  restoredAt: FirestoreTimestamp,
  restoredBy: "admin",
  options: {
    clearExisting: false,
    collections: ["users", "payments"],
    dryRun: false
  },
  results: {
    users: { total: 10, restored: 10, errors: 0 },
    payments: { total: 25, restored: 25, errors: 0 }
  },
  totalRestored: 35
}
```

### Security Rules
```javascript
// Backup and Restore collections - admin only
match /backups/{backupId} {
  allow read, write, delete: if request.auth != null && isAdmin();
}

match /restores/{restoreId} {
  allow read, write, delete: if request.auth != null && isAdmin();
}
```

## 🧪 Testing

### Browser Console Testing
```javascript
// Run comprehensive tests
runBackupTests();

// Or run individual tests
testBackupService();
```

### Test Functions Available
1. **Create backup** with test data
2. **Retrieve all backups** and verify structure
3. **Get system health** statistics
4. **Perform dry run restore** to test logic
5. **Check restore history** functionality

## ⚠️ Important Notes

### Data Safety
- **Always test with dry run** before actual restore
- **Backup before major changes** to system
- **Verify backup integrity** by checking document counts
- **Keep multiple backups** for redundancy

### Performance Considerations
- Large backups may take time to create/restore
- Restore operations use Firestore batches for efficiency
- System health monitoring has minimal performance impact
- Automatic backups run once per day to avoid overhead

### Limitations
- Backup size limited by Firestore document size (1MB)
- Very large collections may need to be backed up in chunks
- Restore operations are atomic (all or nothing per collection)
- Automatic backups only run once per day

## 🚨 Emergency Procedures

### Complete System Restore
1. Navigate to System Health page
2. Select most recent stable backup
3. Enable "Clear existing data" option
4. Select all collections
5. Perform dry run first
6. Execute actual restore

### Partial Restore
1. Select backup with good data
2. Disable "Clear existing data"
3. Select only problematic collections
4. Restore specific collections only

### Troubleshooting
- **Backup fails**: Check Firestore permissions and collection access
- **Restore fails**: Verify backup integrity and try dry run first
- **System health errors**: Check individual collection accessibility
- **Performance issues**: Consider backing up collections individually

## 📞 Support

For issues with the backup and restore system:
1. Check browser console for error messages
2. Verify Firestore security rules
3. Test with dry run before actual operations
4. Contact system administrator for assistance

---

**Last Updated**: January 2025  
**Version**: 1.0  
**Compatibility**: Firebase v9+, React 18+ 