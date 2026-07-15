import cloudinary from "../config/cloudinary.js";
import fs from 'fs'

export const uploadToCloudinary = async (filePath, folder = "courses") => {
  console.log(filePath)
  const result = await cloudinary.uploader.upload(filePath, {
    folder: folder,
  });
  console.log(result)
  fs.unlink(filePath, (err) => {
    if (err) console.log("File delete error:", err.message);
  });
  return { secure_url: result.secure_url, public_id: result.public_id };
};

export const deleteFromCloudinary = async (publicId) => {
  return cloudinary.uploader.destroy(publicId, {
    resource_type: "image",
  });
}; 