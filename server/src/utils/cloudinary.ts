// server/src/utils/cloudinary.ts
import { v2 as cloudinary } from 'cloudinary';
import dotenv from 'dotenv';

dotenv.config();

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export const uploadToCloudinary = async (filePath: string) => {
  try {
    const result = await cloudinary.uploader.upload(filePath, {
      folder: 'heroes',
    });
    return result.secure_url;
  } catch (err) {
    console.error('Erreur lors de l\'upload sur Cloudinary', err);
    throw err;
  }
};

export const deleteFromCloudinary = async (imageUrl: string) => {
  try {
    const publicId = imageUrl.split('/').pop()?.split('.')[0];
    if (!publicId) throw new Error('Public ID introuvable');
    await cloudinary.uploader.destroy(`heroes/${publicId}`);
  } catch (err) {
    console.error('Erreur lors de la suppression sur Cloudinary', err);
    throw err;
  }
};
