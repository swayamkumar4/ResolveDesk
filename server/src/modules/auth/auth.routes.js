import { Router } from "express";
import { rateLimit } from "express-rate-limit";
import { login, getMe } from "./auth.controller.js";
import { protect } from "../../middleware/auth.middleware.js";

const router = Router();

const loginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 10,
    standardHeaders: "draft-7",
    legacyHeaders: false,
    skipSuccessfulRequests: true,
    message: {
        success: false,
        message: "Too many login attempts. Try again later."
    }
});

router.post("/login", loginLimiter, login);
router.get("/me", protect, getMe);

export default router;