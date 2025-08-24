import multer from "multer";
import path from "path";
import fs from "fs";

// Ensure public/temp folder exists
const uploadPath = path.join(process.cwd(), "public", "temp");
if (!fs.existsSync(uploadPath)) {
    fs.mkdirSync(uploadPath, { recursive: true });
}

// Storage config
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, uploadPath);
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname));
    }
});

// File type filter
const fileFilter = (req, file, cb) => {
    const allowedVideo = /mp4|mov|avi|mkv/;
    const allowedImage = /jpg|jpeg|png|webp/;
    const ext = path.extname(file.originalname).toLowerCase();

    if (allowedVideo.test(ext) || allowedImage.test(ext)) {
        cb(null, true);
    } else {
        cb(new Error("Invalid file type"), false);
    }
};

export const upload = multer({
    storage,
    fileFilter,
    limits: { fileSize: 200 * 1024 * 1024 } // 200MB
});
