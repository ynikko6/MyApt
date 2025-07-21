import { 
  collection, 
  addDoc, 
  deleteDoc,
  serverTimestamp,
  getDocs
} from 'firebase/firestore';
import { db } from './config';

// Initialize notices collection with sample data
export const initializeNotices = async () => {
  try {
    console.log('📝 Initializing notices collection...');
    
    // Check if notices collection already has data
    const existingNotices = await getDocs(collection(db, 'notices'));
    
    if (!existingNotices.empty) {
      console.log('Notices collection already has data, skipping initialization');
      return { success: true, message: 'Notices already initialized' };
    }
    
    const sampleNotices = [
      {
        title: 'Welcome to MyApt!',
        message: 'Welcome to your new home! We\'re excited to have you as part of our community. Please review the community guidelines and feel free to reach out if you have any questions.',
        category: 'community',
        expiryDate: null,
        createdAt: serverTimestamp(),
        createdBy: null
      },
      {
        title: 'Monthly Maintenance Schedule',
        message: 'Our monthly maintenance check will be conducted on the 15th of each month. Please ensure your apartment is accessible for routine inspections.',
        category: 'maintenance',
        expiryDate: null,
        createdAt: serverTimestamp(),
        createdBy: null
      },
      {
        title: 'Community BBQ Event',
        message: 'Join us for our monthly community BBQ this Saturday from 2-6 PM in the courtyard. Food and drinks will be provided. All residents are welcome!',
        category: 'events',
        expiryDate: null,
        createdAt: serverTimestamp(),
        createdBy: null
      },
      {
        title: 'Updated Parking Policy',
        message: 'Effective next month, we will be implementing a new parking policy. Each apartment is allocated one parking space. Additional vehicles must be registered with management.',
        category: 'policy',
        expiryDate: null,
        createdAt: serverTimestamp(),
        createdBy: null
      },
      {
        title: 'Emergency Contact Information',
        message: 'For emergencies, please contact: Security: (555) 123-4567, Maintenance: (555) 123-4568, Management: (555) 123-4569. Save these numbers for quick access.',
        category: 'community',
        expiryDate: null,
        createdAt: serverTimestamp(),
        createdBy: null
      }
    ];
    
    // Add all sample notices to Firestore
    const batch = [];
    for (const notice of sampleNotices) {
      const docRef = await addDoc(collection(db, 'notices'), notice);
      batch.push(docRef);
    }
    
    console.log(`Successfully created ${sampleNotices.length} sample notices`);
    
    return { 
      success: true, 
      message: `Initialized ${sampleNotices.length} notices`,
      count: sampleNotices.length
    };
    
  } catch (error) {
    console.error('Error initializing notices:', error);
    return { 
      success: false, 
      error: error.message 
    };
  }
};

// Test function to create a specific notice
export const createTestNotice = async (noticeData) => {
  try {
    const notice = {
      title: noticeData.title || 'Test Notice',
      message: noticeData.message || 'This is a test notice.',
      category: noticeData.category || 'maintenance',
      expiryDate: noticeData.expiryDate || null,
      createdAt: serverTimestamp(),
      createdBy: noticeData.createdBy || null
    };
    
    const docRef = await addDoc(collection(db, 'notices'), notice);
    
    return { 
      success: true, 
      noticeId: docRef.id,
      message: 'Test notice created successfully'
    };
    
  } catch (error) {
    console.error('Error creating test notice:', error);
    return { 
      success: false, 
      error: error.message 
    };
  }
};

// Function to clear all notices (for testing)
export const clearAllNotices = async () => {
  try {
    const noticesSnapshot = await getDocs(collection(db, 'notices'));
    
    const deletePromises = noticesSnapshot.docs.map(doc => 
      deleteDoc(doc.ref)
    );
    
    await Promise.all(deletePromises);
    
    console.log(`Cleared ${noticesSnapshot.docs.length} notices`);
    
    return { 
      success: true, 
      message: `Cleared ${noticesSnapshot.docs.length} notices`
    };
    
  } catch (error) {
    console.error('Error clearing notices:', error);
    return { 
      success: false, 
      error: error.message 
    };
  }
};

// Function to run from browser console for testing
window.initNotices = async () => {
  console.log('📝 Initializing notices...');
  const result = await initializeNotices();
  console.log('📊 Init result:', result);
  return result;
};

window.createTestNotice = async (noticeData) => {
  console.log('📝 Creating test notice...');
  const result = await createTestNotice(noticeData);
  console.log('📊 Create result:', result);
  return result;
};

window.clearNotices = async () => {
  console.log('🗑️ Clearing all notices...');
  const result = await clearAllNotices();
  console.log('📊 Clear result:', result);
  return result;
}; 