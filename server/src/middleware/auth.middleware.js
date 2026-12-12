import jwt from "jsonwebtoken";
import mongoose from "mongoose";
import User from "../modules/auth/auth.model.js";

export const protect = async (req, res, next) => {
    const authorization = req.headers.authorization;

    const match = authorization?.match(/^Bearer (\S+)$/i);

    if (!match) {
        return res.status(401).json({
            success: false,
            message: "Authentication required"
        });
    }

    let decoded;

    try {
        decoded = jwt.verify(
            match[1],
            process.env.JWT_SECRET,
            {
                algorithms: ["HS256"],
                issuer: "resolvedesk",
                audience: "resolvedesk-client"
            }
        );
    } catch {
        return res.status(401).json({
            success: false,
            message: "Invalid or expired token"
        });
    }

    if (!mongoose.isObjectIdOrHexString(decoded.sub)) {
        return res.status(401).json({
            success: false,
            message: "Invalid token"
        });
    }

    try {
        const user = await User.findById(decoded.sub);

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "User not found"
            });
        }

        req.user = user;

        res.set("Cache-Control", "no-store");

        next();
    } catch (error) {
        next(error);
    }
};