// @ts-check

/**
 * Parses Cloudinary configuration from environment variables.
 * Checks standard, VITE-prefixed, and URL-formatted env vars.
 */
function getCloudinaryConfig() {
  const env = import.meta.env;

  let cloudName =
    env.VITE_CLOUDINARY_CLOUD_NAME ||
    env.CLOUDINARY_NAME ||
    env.VITE_CLOUDINARY_NAME;
  let apiKey =
    env.VITE_CLOUDINARY_API_KEY ||
    env.CLOUDINARY_API_KEY;
  let apiSecret =
    env.VITE_CLOUDINARY_API_SECRET ||
    env.CLOUDINARY_SECRET_KEY ||
    env.VITE_CLOUDINARY_SECRET_KEY;

  // Fallback: parse CLOUDINARY_URL format (e.g. cloudinary://apiKey:apiSecret@cloudName)
  const cloudinaryUrl =
    env.CLADINARY_API_ENVIROMENT_VARIABLE ||
    env.CLOUDINARY_URL;

  if ((!cloudName || !apiKey || !apiSecret) && typeof cloudinaryUrl === 'string') {
    const cleanUrl = cloudinaryUrl.replace(/^CLOUDINARY_URL=/, '').trim();
    const match = cleanUrl.match(/^cloudinary:\/\/([^:]+):([^@]+)@(.+)$/);
    if (match) {
      apiKey = apiKey || match[1];
      apiSecret = apiSecret || match[2];
      cloudName = cloudName || match[3];
    }
  }

  if (!cloudName || !apiKey || !apiSecret) {
    throw new Error(
      'Cloudinary configuration is missing. Please ensure CLOUDINARY_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_SECRET_KEY are defined in .env'
    );
  }

  return {
    cloudName: String(cloudName).trim(),
    apiKey: String(apiKey).trim(),
    apiSecret: String(apiSecret).trim(),
  };
}

/**
 * Calculates SHA-1 hex digest using the standard Web Crypto API.
 * @param {string} str
 * @returns {Promise<string>}
 */
async function generateSha1(str) {
  const encoder = new TextEncoder();
  const data = encoder.encode(str);
  const hashBuffer = await crypto.subtle.digest('SHA-1', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map((b) => b.toString(16).padStart(2, '0')).join('');
}

/**
 * Uploads an image file directly to Cloudinary using signed upload.
 *
 * @param {File} file - The image file to upload
 * @param {{ folder?: string }} [options]
 * @returns {Promise<{ publicId: string, url: string, bytes: number, format: string, filename: string }>}
 */
export async function uploadToCloudinary(file, { folder = 'products' } = {}) {
  const { cloudName, apiKey, apiSecret } = getCloudinaryConfig();

  const timestamp = Math.floor(Date.now() / 1000);

  // Cloudinary requires parameters sorted alphabetically before signing
  const stringToSign = folder
    ? `folder=${folder}&timestamp=${timestamp}${apiSecret}`
    : `timestamp=${timestamp}${apiSecret}`;

  const signature = await generateSha1(stringToSign);

  const formData = new FormData();
  formData.append('file', file);
  formData.append('api_key', apiKey);
  formData.append('timestamp', String(timestamp));
  if (folder) {
    formData.append('folder', folder);
  }
  formData.append('signature', signature);

  const endpoint = `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`;

  const response = await fetch(endpoint, {
    method: 'POST',
    body: formData,
  });

  const result = await response.json();

  if (!response.ok || result.error) {
    const errorMsg = result.error?.message || response.statusText || 'Failed to upload image to Cloudinary';
    throw new Error(`Cloudinary upload failed: ${errorMsg}`);
  }

  return {
    publicId: result.public_id,
    url: result.secure_url || result.url,
    bytes: result.bytes || file.size,
    format: result.format || '',
    filename: file.name,
  };
}
