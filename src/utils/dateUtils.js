import { format, parseISO, isValid, differenceInDays, isAfter, startOfMonth, endOfMonth } from 'date-fns';

// Format date for display
export const formatDate = (date, formatString = 'MM/dd/yyyy') => {
  if (!date) return 'N/A';
  
  try {
    const dateObj = typeof date === 'string' ? parseISO(date) : new Date(date);
    if (!isValid(dateObj)) return 'Invalid Date';
    
    return format(dateObj, formatString);
  } catch (error) {
    console.error('Error formatting date:', error);
    return 'Invalid Date';
  }
};

// Format date for input fields
export const formatDateForInput = (date) => {
  if (!date) return '';
  
  try {
    const dateObj = typeof date === 'string' ? parseISO(date) : new Date(date);
    if (!isValid(dateObj)) return '';
    
    return format(dateObj, 'yyyy-MM-dd');
  } catch (error) {
    console.error('Error formatting date for input:', error);
    return '';
  }
};

// Check if date is overdue
export const isOverdue = (dueDate) => {
  if (!dueDate) return false;
  
  try {
    const due = typeof dueDate === 'string' ? parseISO(dueDate) : new Date(dueDate);
    const today = new Date();
    
    return isAfter(today, due);
  } catch (error) {
    console.error('Error checking overdue status:', error);
    return false;
  }
};

// Calculate days overdue
export const getDaysOverdue = (dueDate) => {
  if (!dueDate) return 0;
  
  try {
    const due = typeof dueDate === 'string' ? parseISO(dueDate) : new Date(dueDate);
    const today = new Date();
    
    return Math.max(0, differenceInDays(today, due));
  } catch (error) {
    console.error('Error calculating days overdue:', error);
    return 0;
  }
};

// Get month range for current month
export const getCurrentMonthRange = () => {
  const now = new Date();
  const start = startOfMonth(now);
  const end = endOfMonth(now);
  
  return {
    start: formatDateForInput(start),
    end: formatDateForInput(end)
  };
};

// Get month range for previous month
export const getPreviousMonthRange = () => {
  const now = new Date();
  const previousMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);
  const start = startOfMonth(previousMonth);
  const end = endOfMonth(previousMonth);
  
  return {
    start: formatDateForInput(start),
    end: formatDateForInput(end)
  };
};

// Get date range for last 30 days
export const getLast30DaysRange = () => {
  const end = new Date();
  const start = new Date();
  start.setDate(start.getDate() - 30);
  
  return {
    start: formatDateForInput(start),
    end: formatDateForInput(end)
  };
};

// Get date range for last 90 days
export const getLast90DaysRange = () => {
  const end = new Date();
  const start = new Date();
  start.setDate(start.getDate() - 90);
  
  return {
    start: formatDateForInput(start),
    end: formatDateForInput(end)
  };
};

// Get date range for current year
export const getCurrentYearRange = () => {
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 1); // January 1st
  const end = new Date(now.getFullYear(), 11, 31); // December 31st
  
  return {
    start: formatDateForInput(start),
    end: formatDateForInput(end)
  };
};

// Format relative time (e.g., "2 days ago", "1 week ago")
export const formatRelativeTime = (date) => {
  if (!date) return 'N/A';
  
  try {
    const dateObj = typeof date === 'string' ? parseISO(date) : new Date(date);
    if (!isValid(dateObj)) return 'Invalid Date';
    
    const now = new Date();
    const diffInDays = differenceInDays(now, dateObj);
    
    if (diffInDays === 0) return 'Today';
    if (diffInDays === 1) return 'Yesterday';
    if (diffInDays > 1 && diffInDays < 7) return `${diffInDays} days ago`;
    if (diffInDays >= 7 && diffInDays < 14) return '1 week ago';
    if (diffInDays >= 14 && diffInDays < 21) return '2 weeks ago';
    if (diffInDays >= 21 && diffInDays < 28) return '3 weeks ago';
    if (diffInDays >= 28 && diffInDays < 365) return `${Math.floor(diffInDays / 30)} months ago`;
    if (diffInDays >= 365) return `${Math.floor(diffInDays / 365)} years ago`;
    
    return formatDate(dateObj);
  } catch (error) {
    console.error('Error formatting relative time:', error);
    return 'Invalid Date';
  }
};

// Validate date range
export const validateDateRange = (startDate, endDate) => {
  if (!startDate || !endDate) {
    return { isValid: false, error: 'Both start and end dates are required' };
  }
  
  try {
    const start = parseISO(startDate);
    const end = parseISO(endDate);
    
    if (!isValid(start) || !isValid(end)) {
      return { isValid: false, error: 'Invalid date format' };
    }
    
    if (isAfter(start, end)) {
      return { isValid: false, error: 'Start date cannot be after end date' };
    }
    
    return { isValid: true };
  } catch (error) {
    return { isValid: false, error: 'Error validating date range' };
  }
}; 