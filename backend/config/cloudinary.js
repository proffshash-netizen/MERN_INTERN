import { v2 as cloudinary } from "cloudinary";

const config = {
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME || process.env.cloudianry_cloud_name || process.env.cloudinary_cloud_name,
    api_key: process.env.CLOUDINARY_API_KEY || process.env.cloudinary_api_key,
    api_secret: process.env.CLOUDINARY_API_SECRET || process.env.cloudinary_api_secret
};

cloudinary.config(config);

export const isCloudinaryConfigured = Object.values(config).every(Boolean);
export default cloudinary;