import express from "express"
import { authMiddleware } from "../middlewares/auth.middleware.js";
import { searchCatelog } from "../controllers/search.controller.js";

const router = express.Router();

//Routes - 
router.get("/search", authMiddleware, searchCatelog);

export default router;