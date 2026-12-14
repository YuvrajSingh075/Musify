import express from "express";
import {changePassword, saveToPlaylist, sendMail, sendOtp, userLogout, userProfile, userRegister, verifyOtp} from "../controllers/auth.controller.js";
import { userLogin } from "../controllers/auth.controller.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";

const router = express.Router()

router.post("/register", userRegister)
router.post("/login", userLogin)
router.get("/profile", authMiddleware, userProfile)
router.get("/logout", authMiddleware, userLogout);

router.post("/song/:id", authMiddleware, saveToPlaylist)

router.post("/sendMail", sendMail)
router.post("/sendOtp", sendOtp)
router.post("/verifyOtp", verifyOtp)
router.post("/changePassword", changePassword)

export default router;