import express from 'express'
import { uploadAudio, uploadThumbnail } from '../middlewares/multer.js';
import { Addthumbnail, createAlbum, createSong, deleteSong, getAllAlbum, getAllSongs, getAllSongsByAlbum, getSingleSong } from '../controllers/song.controller.js';
import { authMiddleware } from '../middlewares/auth.middleware.js';

const router = express.Router();

router.post("/album/new", authMiddleware, uploadThumbnail, createAlbum);

router.get("/album/all", authMiddleware, getAllAlbum);

router.post("/new", authMiddleware, uploadAudio, createSong);

router.post("/:id", authMiddleware, uploadThumbnail, Addthumbnail);

router.get("/all", authMiddleware, getAllSongs);

router.get("/album/:id", authMiddleware, getAllSongsByAlbum);

router.delete("/:id", authMiddleware, deleteSong);

router.get("/single/:id", authMiddleware, getSingleSong);
 
export default router;  