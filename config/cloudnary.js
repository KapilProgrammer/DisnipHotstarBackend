import { v2 as cloudinary } from "cloudinary";
import fs from "fs";
import dotenv from "dotenv";
dotenv.config();

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export const uploadPhotoOrVideo = async (localFilePath) => {
  try {
    if (!localFilePath) return null;

    const result = await cloudinary.uploader.upload(localFilePath, {
      resource_type: "auto",
    });

    fs.unlinkSync(localFilePath); // cleanup local file

    return result;
  } catch (error) {
    console.error("Cloudinary Upload Error:", error);
    return null;
  }
};

// import { exec } from "child_process";
// import path from "path";
// import fs from "fs";
// import { v2 as cloudinary } from "cloudinary";
// import dotenv from "dotenv";
// dotenv.config();

// cloudinary.config({
//   cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
//   api_key: process.env.CLOUDINARY_API_KEY,
//   api_secret: process.env.CLOUDINARY_API_SECRET,
// });

// // Function to compress video
// const compressVideo = (inputPath) => {
//   return new Promise((resolve, reject) => {
//     const outputPath = path.join(
//       path.dirname(inputPath),
//       `compressed_${Date.now()}.mp4`
//     );

//     // Example compression command: reduce bitrate, keep format
//     const command = `ffmpeg -i "${inputPath}" -vcodec libx264 -crf 28 -preset veryfast "${outputPath}" -y`;

//     exec(command, (error) => {
//       if (error) {
//         reject(error);
//       } else {
//         resolve(outputPath);
//       }
//     });
//   });
// };

// export const uploadPhotoOrVideo = async (localFilePath) => {
//   try {
//     if (!localFilePath) return null;

//     let filePathToUpload = localFilePath;

//     // If it's a video, compress before uploading
//     const ext = path.extname(localFilePath).toLowerCase();
//     if ([".mp4", ".mov", ".avi", ".mkv"].includes(ext)) {
//       filePathToUpload = await compressVideo(localFilePath);
//       fs.unlinkSync(localFilePath); // remove original uncompressed file
//     }

//     const result = await cloudinary.uploader.upload(filePathToUpload, {
//       resource_type: "auto",
//     });

//     fs.unlinkSync(filePathToUpload); // remove compressed file after upload
//     return result;
//   } catch (error) {
//     console.error("Cloudinary Upload Error:", error);
//     return null;
//   }
// };

