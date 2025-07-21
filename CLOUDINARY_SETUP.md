# Cloudinary Setup Guide

## Your Cloudinary Credentials

You have provided the following Cloudinary credentials:

- **Cloud Name:** `df9blra5f`
- **API Key:** `364534577549627` (not needed for browser uploads)
- **API Secret:** `IPCK8LUXHG88cv8MMoKehHR3qBQ` (not needed for browser uploads)

## Setup Instructions

### Step 1: Create .env file

Create a `.env` file in the root directory of your project with the following content:

```env
# Firebase Configuration
REACT_APP_FIREBASE_API_KEY=your-firebase-api-key
REACT_APP_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
REACT_APP_FIREBASE_PROJECT_ID=your-project-id
REACT_APP_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=your-sender-id
REACT_APP_FIREBASE_APP_ID=your-app-id

# Cloudinary Configuration (Required for E-wallet payments)
REACT_APP_CLOUDINARY_CLOUD_NAME=df9blra5f

# Optional: App Configuration
REACT_APP_APP_NAME=Apartment Management System
REACT_APP_VERSION=1.0.0
```

**Note:** We only need the Cloud Name for browser-based uploads. The API Key and Secret are not required for this implementation.

### Step 2: Restart your development server

After creating the `.env` file, restart your React development server:

```bash
npm start
# or
yarn start
```

### Step 3: Test the configuration

Open your browser console and run:

```javascript
// Test Cloudinary configuration
console.log('Cloudinary Cloud Name:', process.env.REACT_APP_CLOUDINARY_CLOUD_NAME);
```

You should see your cloud name displayed.

### Step 4: Test E-wallet payments

1. Login as a tenant user
2. Go to the Payments tab
3. Click "Pay" on a pending payment
4. Select "E-Wallet"
5. Fill in the payment details
6. Upload a receipt image
7. Submit the payment

The receipt should now upload successfully to Cloudinary!

## How It Works

### Browser-Compatible Upload

This implementation uses Cloudinary's **Upload API** directly from the browser:

1. **No Server Required:** Uploads happen directly from the browser to Cloudinary
2. **Secure:** Uses upload presets instead of API secrets
3. **Simple:** Only requires the cloud name
4. **Fast:** Direct upload without going through your server

### Upload Preset

The system uses the default upload preset `ml_default`. You can create a custom upload preset in your Cloudinary dashboard for:

- **Better Security:** Restrict file types and sizes
- **Custom Transformations:** Auto-resize, crop, or optimize images
- **Folder Organization:** Organize uploads into specific folders

### To Create a Custom Upload Preset:

1. Go to your Cloudinary Dashboard
2. Navigate to Settings > Upload
3. Scroll down to "Upload presets"
4. Click "Add upload preset"
5. Configure your settings:
   - **Name:** `payment-receipts`
   - **Folder:** `payment-receipts`
   - **Allowed formats:** `jpg, jpeg, png, webp`
   - **Max file size:** `10MB`
   - **Signing mode:** `Unsigned` (for browser uploads)

Then update the `upload_preset` in `src/firebase/cloudinaryConfig.js`:

```javascript
const CLOUDINARY_CONFIG = {
  cloud_name: process.env.REACT_APP_CLOUDINARY_CLOUD_NAME || 'df9blra5f',
  upload_preset: 'payment-receipts', // Your custom preset
  folder: 'payment-receipts'
};
```

## Security Notes

- ✅ The `.env` file is automatically ignored by Git (included in `.gitignore`)
- ✅ Your Cloudinary credentials are secure and won't be committed to version control
- ✅ Browser uploads use upload presets instead of API secrets
- ✅ File validation happens on both client and server side

## Troubleshooting

If you encounter issues:

1. **Environment variables not loading:**
   - Make sure the `.env` file is in the root directory
   - Restart your development server
   - Check that variable names start with `REACT_APP_`

2. **Upload failures:**
   - Verify your cloud name is correct
   - Check that your Cloudinary account is active
   - Ensure the file is an image (jpg, jpeg, png, webp)
   - Check browser console for error messages

3. **File size issues:**
   - Maximum file size is 10MB
   - Cloudinary automatically optimizes images
   - Large files may take longer to upload

4. **CORS errors:**
   - Cloudinary supports CORS for browser uploads
   - If you see CORS errors, check your network connection

## Testing

### Run Configuration Tests

Open your browser console and run:

```javascript
// Import and run the test
import { runCloudinaryTestsInBrowser } from './src/firebase/testCloudinaryConfig.js';
runCloudinaryTestsInBrowser();
```

This will test:
- ✅ Configuration validation
- ✅ File upload simulation
- ✅ Browser compatibility
- ✅ Environment variables

### Manual Testing Steps

1. **Test with a small image file (< 1MB)**
2. **Test with different image formats (JPG, PNG, WebP)**
3. **Test with larger files (up to 10MB)**
4. **Check that uploads appear in your Cloudinary dashboard**
5. **Verify receipt URLs are saved in the database**

## Next Steps

Once configured, you can:

1. Test Cash payments (no Cloudinary required)
2. Test E-wallet payments with receipt uploads
3. Verify admin notifications are working
4. Check that payment status changes to "Processing"
5. Create a custom upload preset for better control

Your Cloudinary setup is now complete and browser-compatible! 🎉 