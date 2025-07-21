// Test script to verify Cloudinary upload preset configuration
import { getCloudinaryConfigStatus, testCloudinaryUpload } from './cloudinaryConfig.js';

// Test the current configuration
export const testCloudinaryPreset = async () => {
  console.log('🔍 Testing Cloudinary Configuration...');
  
  // Check configuration status
  const configStatus = getCloudinaryConfigStatus();
  console.log('📋 Configuration Status:', configStatus);
  
  if (!configStatus.isConfigured) {
    console.error('❌ Cloudinary not properly configured!');
    console.log('Please check your environment variables and upload preset setup.');
    return false;
  }
  
  // Create a test file (you can replace this with an actual file)
  const testFile = new File(['test'], 'test.txt', { type: 'text/plain' });
  
  try {
    console.log('🧪 Testing upload with current preset...');
    const result = await testCloudinaryUpload(testFile);
    
    if (result.success) {
      console.log('✅ Upload test successful!');
      console.log('📸 Uploaded URL:', result.result.url);
      return true;
    } else {
      console.error('❌ Upload test failed:', result.error);
      return false;
    }
  } catch (error) {
    console.error('❌ Upload test error:', error);
    return false;
  }
};

// Function to test with an actual image file
export const testWithImageFile = async (imageFile) => {
  if (!imageFile) {
    console.error('❌ No image file provided');
    return false;
  }
  
  console.log('🖼️ Testing with actual image file:', imageFile.name);
  
  try {
    const result = await testCloudinaryUpload(imageFile);
    
    if (result.success) {
      console.log('✅ Image upload successful!');
      console.log('📸 Image URL:', result.result.url);
      console.log('🆔 Public ID:', result.result.publicId);
      return result.result;
    } else {
      console.error('❌ Image upload failed:', result.error);
      return false;
    }
  } catch (error) {
    console.error('❌ Image upload error:', error);
    return false;
  }
};

// Export for use in browser console
if (typeof window !== 'undefined') {
  window.testCloudinaryPreset = testCloudinaryPreset;
  window.testWithImageFile = testWithImageFile;
} 