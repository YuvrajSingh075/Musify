import multer from "multer";

const storage = multer.memoryStorage();

export const uploadThumbnail = multer({storage}).single("file");

export const uploadAudio = multer({storage}).single("audio");

