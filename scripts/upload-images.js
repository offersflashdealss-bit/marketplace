// Utility script for uploading multiple product images
// Run this in Node.js environment

const CONVEX_SITE_URL = "https://modest-sparrow-2.convex.site";
const ADMIN_SECRET = "your-secure-admin-key-2024";

async function uploadImageToConvex(imageFile, imageName) {
  try {
    // Step 1: Generate upload URL
    const uploadUrlResponse = await fetch(`${CONVEX_SITE_URL}/api/mutations`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        path: 'images:generateUploadUrl',
        args: { adminSecret: ADMIN_SECRET }
      })
    });
    
    const { result: uploadUrl } = await uploadUrlResponse.json();
    
    // Step 2: Upload the file
    const uploadResponse = await fetch(uploadUrl, {
      method: 'POST',
      headers: { 'Content-Type': imageFile.type },
      body: imageFile
    });
    
    const { storageId } = await uploadResponse.json();
    
    // Step 3: Get permanent URL
    const urlResponse = await fetch(`${CONVEX_SITE_URL}/api/mutations`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        path: 'images:uploadAndGetImageUrl',
        args: { storageId, adminSecret: ADMIN_SECRET }
      })
    });
    
    const { result } = await urlResponse.json();
    
    console.log(`✅ Uploaded ${imageName}:`, result.imageUrl);
    return result.imageUrl;
    
  } catch (error) {
    console.error(`❌ Failed to upload ${imageName}:`, error);
    throw error;
  }
}

// Example usage:
// const imageFile = new File([imageBuffer], 'rolex-submariner-1.jpg', { type: 'image/jpeg' });
// const url = await uploadImageToConvex(imageFile, 'Rolex Submariner Hero Image');