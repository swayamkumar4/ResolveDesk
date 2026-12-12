import express from "express";
import cors from "cors";

import authRoutes from "./modules/auth/auth.routes.js";
import incidentRoutes from "./modules/incidents/incident.routes.js";
import dashboardRoutes from "./modules/dashboard/dashboard.routes.js";

import { protect } from "./middleware/auth.middleware.js";
import { notFound, errorHandler } from "./middleware/error.middleware.js";

const app = express();

app.disable("x-powered-by");

if (process.env.TRUST_PROXY === "1") {
    app.set("trust proxy", 1);
}

const allowedOrigins = (
    process.env.CLIENT_URL || "http://localhost:5173"
)
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean);

app.use(cors({
    origin: (origin, callback) => {
        if (!origin || allowedOrigins.includes(origin)) {
            return callback(null, true);
        }

        const error = new Error("Origin not allowed by CORS");
        error.statusCode = 403;

        return callback(error);
    }
}));

app.use(express.json({ limit: "100kb" }));

app.get("/", (req, res) => {
    res.status(200).json({
        message: "ResolveDesk API is running"
    });
});

app.use("/api/auth", authRoutes);

app.use("/api/incidents", protect, incidentRoutes);
app.use("/api/dashboard", protect, dashboardRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;