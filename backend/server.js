import "dotenv/config";
import express from "express";
import connectDB from "./config/db.js"
import cloudinary from "cloudinary"
import cookieParser from "cookie-parser";

import authRoutes from "./routes/auth.routes.js";
import songRoutes from "./routes/song.routes.js"
import searchRoutes from "./routes/search.route.js"

const app = express();

cloudinary.v2.config({
    cloud_name: process.env.Cloud_Name,
    api_key: process.env.Cloud_Api,
    api_secret: process.env.Cloud_Secret,
})

//middlewares-
app.use(express.json())
app.use(cookieParser()) 

// Wait for MongoDB before any API middleware or controller uses a model.
app.use("/api", async (req, res, next) => {
    try {
        await connectDB();
        next();
    } catch (error) {
        console.error("MongoDB connection failed:", error.message);
        res.status(503).json({ message: "Database connection unavailable" });
    }
});

//Routes-
app.use("/api/auth", authRoutes)
app.use("/api/song", songRoutes)
app.use("/api", searchRoutes)

app.listen(5000, () => {
    console.log(`Server is runnig on http://localhost:5000`)
})
