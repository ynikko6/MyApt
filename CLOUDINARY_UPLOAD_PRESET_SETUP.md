# Cloudinary Upload Preset Setup Guide

## The Problem
Your application is getting a "Upload preset not found" error because the upload preset `ml_default` doesn't exist in your Cloudinary account.

## Solution: Create an Upload Preset

### Step 1: Log into Cloudinary Dashboard
1. Go to https://cloudinary.com/console
2. Log in with your account credentials

### Step 2: Navigate to Upload Presets
1. In the left sidebar, click on **Settings**
2. Click on **Upload** tab
3. Scroll down to **Upload presets** section

### Step 3: Create New Upload Preset
1. Click **Add upload preset**
2. Fill in the following details:
   - **Preset name**: `ml_default` (or any name you prefer)
   - **Signing Mode**: Choose **Unsigned** (for client-side uploads)
   - **Folder**: `payment-receipts` (optional, for organization)

### Step 4: Configure Upload Preset Settings
1. **Access Mode**: Set to **Public** (so uploaded images are publicly accessible)
2. **Allowed formats**: Select image formats (jpg, png, webp)
3. **Max file size**: Set to 10MB or your preferred limit
4. **Transformation**: Leave as default (no transformations)

### Step 5: Save the Preset
1. Click **Save** to create the upload preset
2. Note down the preset name exactly as you created it

### Step 6: Update Your Application (if needed)
If you used a different preset name than `ml_default`, update the configuration:

```javascript
// In src/firebase/cloudinaryConfig.js
const CLOUDINARY_CONFIG = {
  cloud_name: process.env.REACT_APP_CLOUDINARY_CLOUD_NAME || 'df9blra5f',
  upload_preset: 'YOUR_PRESET_NAME_HERE', // Update this to match your preset
  folder: 'payment-receipts'
};
```

## Alternative: Use Existing Preset
If you already have an upload preset in your Cloudinary account:
1. Go to Settings > Upload > Upload presets
2. Find an existing preset name
3. Update the `upload_preset` value in `cloudinaryConfig.js` to match

## Test the Setup
After creating the upload preset, test the e-wallet payment upload functionality in your application.

## Common Issues
- **Preset name mismatch**: Make sure the preset name in your code exactly matches the one in Cloudinary
- **Unsigned mode**: For client-side uploads, the preset must be set to "Unsigned"
- **Public access**: Images need to be publicly accessible for the application to display them

## Security Note
Since we're using unsigned uploads, anyone can upload to your Cloudinary account using this preset. For production, consider:
- Using signed uploads with server-side implementation
- Setting up proper access controls
- Monitoring upload usage 