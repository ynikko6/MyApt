# Stats Page Features Documentation

## Overview
The Stats page has been completely redesigned to provide comprehensive analytics, report generation, and late fee management functionality for the apartment management system.

## 🎯 Key Features

### 1. Real-Time Dashboard Statistics
- **Total Revenue**: Sum of all payments
- **Total Tenants**: Count of tenant users
- **Occupancy Rate**: Percentage of occupied apartments
- **Pending Maintenance**: Number of pending maintenance requests

### 2. Payment Status Overview
- **Paid Payments**: Successfully completed payments
- **Pending Payments**: Payments awaiting processing
- **Overdue Payments**: Payments past due date
- **Late Fees Summary**: Total and potential late fees

### 3. Interactive Charts
- **Monthly Revenue Chart**: Area chart showing revenue trends
- **Occupancy Rate Chart**: Pie chart showing occupied vs available units
- **Payment Type Distribution**: Pie chart of payment types
- **Late Fee Trends**: Bar chart of monthly late fees

### 4. PDF Report Generation
Generate comprehensive PDF reports with the following options:

#### Earnings Report
- Revenue summary for selected date range
- Payment status breakdown
- Detailed payment list with tenant and apartment information
- Monthly revenue trends

#### Occupancy Report
- Apartment occupancy statistics
- Detailed apartment information (unit, building, floor, bedrooms, bathrooms, rent)
- Tenant information and contact details
- Occupancy rate calculations

#### Maintenance Report
- Maintenance request summary
- Request status breakdown
- Priority level analysis
- Detailed maintenance request information

#### Comprehensive Financial Report
- Complete financial overview
- Revenue breakdown by payment type (Rent, Deposit, Late Fee, Maintenance Fee)
- Monthly revenue analysis
- Payment count statistics

### 5. Late Fee Management System

#### Automatic Late Fee Calculation
- **5% late fee**: 1-5 days overdue
- **10% late fee**: 6-15 days overdue
- **15% late fee**: 16-30 days overdue
- **20% late fee**: Over 30 days overdue

#### Manual Late Fee Management
- Select overdue payments from a list
- Add custom late fee amounts
- Provide reasons for late fees
- Automatic creation of late fee payment records

#### Late Fee Statistics
- Total collected late fees
- Potential late fees for overdue payments
- Monthly late fee trends
- Per-tenant late fee calculations

## 🛠 Technical Implementation

### Dependencies Added
```json
{
  "jspdf": "^2.5.1",
  "jspdf-autotable": "^3.8.1",
  "date-fns": "^2.30.0"
}
```

### New Files Created
1. `src/pages/stats/reportGenerator.js` - PDF report generation
2. `src/pages/stats/penaltyService.js` - Late fee management
3. `src/utils/dateUtils.js` - Date utility functions

### Updated Files
1. `src/pages/stats/Stats.jsx` - Main stats page component
2. `src/pages/stats/stats.scss` - Enhanced styling
3. `src/components/chart/Chart.jsx` - Multi-chart type support
4. `src/firebase/sampleData.js` - Sample data with overdue payments

## 📊 Data Structure

### Payment Status Types
- `Paid`: Successfully completed payments
- `Pending`: Payments awaiting processing
- `Overdue`: Payments past due date
- `Cancelled`: Cancelled payments

### Payment Types
- `Rent`: Monthly rent payments
- `Deposit`: Security deposits
- `Late Fee`: Late payment fees
- `Maintenance Fee`: Maintenance-related charges
- `Partial Payment`: Partial rent payments
- `Other`: Miscellaneous payments

### Late Fee Calculation Logic
```javascript
if (daysLate <= 5) {
  lateFeeAmount = originalAmount * 0.05; // 5%
} else if (daysLate <= 15) {
  lateFeeAmount = originalAmount * 0.10; // 10%
} else if (daysLate <= 30) {
  lateFeeAmount = originalAmount * 0.15; // 15%
} else {
  lateFeeAmount = originalAmount * 0.20; // 20%
}
```

## 🎨 User Interface Features

### Responsive Design
- Mobile-friendly layout
- Adaptive grid system
- Touch-friendly controls

### Material-UI Components
- Cards for statistics display
- Dialogs for report generation and late fee management
- Chips for status indicators
- Icons for visual enhancement

### Interactive Elements
- Hover effects on cards
- Loading states for operations
- Success/error notifications
- Form validation

## 🔐 Security & Permissions

### Role-Based Access
- **Admin Users**: Full access to all features
- **Tenant Users**: Limited access to their own payment data

### Data Validation
- Input validation for late fee amounts
- Date range validation for reports
- Required field validation

## 📱 Usage Instructions

### Generating Reports
1. Click "Generate Report" button
2. Select report type (Earnings, Occupancy, Maintenance, Financial)
3. Choose date range (start and end dates)
4. Click "Generate" to create and download PDF

### Managing Late Fees
1. Click "Manage Late Fees" button (admin only)
2. Select an overdue payment from the list
3. Enter late fee amount and reason
4. Click "Add Late Fee" to create the charge

### Viewing Statistics
- Statistics cards show real-time data
- Charts update automatically with new data
- Hover over chart elements for detailed information

## 🧪 Testing

### Sample Data
The system includes sample data with:
- 6 tenants with various payment statuses
- 6 apartments with different occupancy states
- Overdue payments for testing late fee functionality
- Existing late fee payments

### Test Scenarios
1. **Report Generation**: Test all report types with different date ranges
2. **Late Fee Management**: Add late fees to overdue payments
3. **Data Visualization**: Verify charts display correct data
4. **Responsive Design**: Test on different screen sizes

## 🚀 Future Enhancements

### Planned Features
- Email report delivery
- Automated late fee generation
- Advanced analytics and forecasting
- Export to Excel/CSV formats
- Custom report templates
- Real-time notifications for overdue payments

### Performance Optimizations
- Data caching for better performance
- Lazy loading for large datasets
- Optimized PDF generation for large reports

## 🐛 Troubleshooting

### Common Issues
1. **PDF Generation Fails**: Check browser compatibility and file permissions
2. **Late Fee Not Added**: Verify payment selection and required fields
3. **Charts Not Displaying**: Ensure data is properly formatted
4. **Date Range Errors**: Validate start and end dates

### Error Handling
- Graceful error messages for user feedback
- Console logging for debugging
- Fallback data for missing information

## 📞 Support

For technical support or feature requests, please refer to the main project documentation or contact the development team. 