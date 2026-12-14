import jwt from "jsonwebtoken";
import userModel from "../models/user.model.js";

export const authMiddleware = async (req, res, next) => {
    try {
        const token = req.cookies.token;

        if (!token) {
            return res.status(400).json({
                message: "Unauthorized, token is missing"
            })
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET)

        if (!decoded) {
            return res.status(401).json({
                message: "Unauthorized, token is invaild"
            });
        }

        req.user = await userModel.findById(decoded.id)

        next();

    } catch (error) {
        return res.status(500).json({
            message: "Please Login",
        })
    }
}
